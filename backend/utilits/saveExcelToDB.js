import { Student } from "../model/student.Model.js";
import moment from "moment";

export const saveExcelToDB = async (req, res, next, data) => {
  if (!Array.isArray(data)) {
    return res.status(400).json({
      success: false,
      message: "Invalid data format: Expected an array",
    });
  }

  let savedData = [];

  for (const student of data) {
    try {
      let rollNo = student["Reg No"];
      let name = student["Name"];
      let classname = student["Class"];
      let dob = student["DOB"];
      let email = student["Email"];

      // 🚨 Validate required fields before saving
      if (!rollNo || !name || !classname || !dob || !email) {
        console.error(`Missing fields in row: ${JSON.stringify(student)}`);
        continue; // Skip this entry
      }

      let existingStudent = await Student.findOne({ rollno: rollNo });
      if (existingStudent) {
        console.error(`Student already exists: ${rollNo}`);
        continue;
      }
      if (dob) {
        if (typeof dob === "number") {
          // Convert Excel serial number to date
          dob = moment("1900-01-01")
            .add(dob - 2, "days")
            .format("DD/MM/YYYY");
        } else {
          // Handle standard date formats
          dob = moment(
            dob,
            ["YYYY-MM-DD", "MM/DD/YYYY", "DD/MM/YYYY"],
            true
          ).isValid()
            ? moment(dob).format("DD/MM/YYYY")
            : dob; // Fallback if invalid
        }
      }

      const newStudent = new Student({
        name,
        rollno: rollNo,
        classname,
        dob,
        email,
      });

      await newStudent.save();
      savedData.push(newStudent);
    } catch (error) {
      console.error(`Error saving student: ${error.message}`);
    }
  }
};
