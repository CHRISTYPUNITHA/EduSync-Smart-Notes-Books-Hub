import xlsx from "xlsx";
import fs from "fs/promises";
import moment from "moment";
import { Student } from "../model/student.Model.js";
import StatusCodes from "http-status-codes";

export const ImportExcelFile = async (req, res, next) => {
  if (!req.file) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: "No file uploaded" });
  }

  const filePath = req.file.path;

  try {
    const workbook = xlsx.readFile(filePath);
    const sheetNames = workbook.SheetNames;
    let jsonData = [];

    const headerMapping = {
      regno: "rollno",
      rollnumber: "rollno",
      rollno: "rollno",
      name: "name",
      studentname: "name",
      fullname: "name",
      dob: "dob",
      dateofbirth: "dob",
      email: "email",
      mail: "email",
      emailid: "email",
      fees: "fees",
      feesamount: "fees",
      amount: "fees",
      class: "classname",
      course: "classname",
      contact: "contact",
      phone: "contact",
      contactnumber: "contact",
      phonenumber: "contact",
    };

    for (const sheetName of sheetNames) {
      const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], {
        header: 1,
      });

      if (!sheetData.length) continue;

      const headers = sheetData[0].map((header) =>
        header?.toString().trim().toLowerCase().replace(/\s+/g, "")
      );

      for (let i = 1; i < sheetData.length; i++) {
        const row = sheetData[i];
        const rowData = {};

        headers.forEach((header, index) => {
          const mappedHeader = headerMapping[header] || header;
          rowData[mappedHeader] = (row[index] || "").toString().trim();
        });

        // Skip if essential fields are missing
        if (!rowData.rollno || !rowData.name) continue;

        // Format DOB
        if (rowData.dob) {
          if (!isNaN(rowData.dob)) {
            rowData.dob = moment("1900-01-01")
              .add(rowData.dob - 2, "days")
              .format("DD/MM/YYYY");
          } else {
            rowData.dob = moment(
              rowData.dob,
              ["YYYY-MM-DD", "MM/DD/YYYY", "DD/MM/YYYY"],
              true
            ).isValid()
              ? moment(rowData.dob).format("DD/MM/YYYY")
              : rowData.dob;
          }
        }

        jsonData.push(rowData);
      }
    }

    const existingRollNumbers = new Set(
      (await Student.find({}, "rollno")).map((s) => s.rollno).filter(Boolean)
    );

    const newStudents = jsonData.filter(
      (student) => !existingRollNumbers.has(student.rollno)
    );

    await fs.unlink(filePath);

    if (newStudents.length === 0) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: `All ${existingRollNumbers.size} students already exist.`,
      });
    }

    await Student.insertMany(newStudents);

    res.status(StatusCodes.OK).json({
      success: true,
      message: `${newStudents.length} out of ${jsonData.length} students added successfully.`,
      data: newStudents,
    });
  } catch (error) {
    console.error("Error processing file:", error);

    try {
      await fs.unlink(filePath); // Attempt to delete even on error
    } catch (unlinkErr) {
      console.warn("Failed to delete file after error:", unlinkErr.message);
    }

    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Failed to process Excel file",
    });
  }
};
