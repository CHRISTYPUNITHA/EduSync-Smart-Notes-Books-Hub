import React, { useState } from "react";
import customFetch from "../utilits/customFetch";
import * as XLSX from "xlsx";
import moment from "moment";
import { toast } from "react-toastify";
import {
  Upload as UploadIcon,
  ChevronLeft,
  ChevronRight,
  InsertDriveFile,
  CheckCircle,
} from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

const ExcelUpload = () => {
  const [file, setFile] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [allSheetData, setAllSheetData] = useState({});
  const [activeSheet, setActiveSheet] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [header, setHeaders] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState("");
  const itemsPerPage = 15;

  const handleFileInputChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setCurrentPage(1);

      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const data = new Uint8Array(event.target.result);
          const workbook = XLSX.read(data, { type: "array" });

          const sheetData = {};
          for (const sheetName of workbook.SheetNames) {
            const worksheet = workbook.Sheets[sheetName];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {
              header: 1,
              raw: true,
            });

            if (jsonData.length === 0) {
              console.warn(`Sheet "${sheetName}" is empty`);
              continue;
            }

            const headers = jsonData[0].map(
              (h, index) => h || `Column ${index + 1}`
            );
            setHeaders(headers);

            const tablePreview = jsonData.slice(1).map((row) => {
              let rowData = {};
              headers.forEach((header, index) => {
                rowData[header] = row[index] ?? "";
              });

              if (rowData["DOB"]) {
                if (typeof rowData["DOB"] === "number") {
                  rowData["DOB"] = moment("1900-01-01")
                    .add(rowData["DOB"] - 2, "days")
                    .format("DD/MM/YYYY");
                } else {
                  rowData["DOB"] = moment(rowData["DOB"], [
                    "YYYY-MM-DD",
                    "MM/DD/YYYY",
                    "DD/MM/YYYY",
                  ]).isValid()
                    ? moment(rowData["DOB"]).format("DD/MM/YYYY")
                    : rowData["DOB"];
                }
              }

              return rowData;
            });

            sheetData[sheetName] = tablePreview;
          }

          setAllSheetData(sheetData);
          setActiveSheet(workbook.SheetNames[0]);
          setTableData(sheetData[workbook.SheetNames[0]]);
          toast.success("File processed successfully");
        } catch (error) {
          console.error("Error processing file:", error);
          toast.error("Error processing file. Please check the format.");
        }
      };

      reader.readAsArrayBuffer(selectedFile);
    }
  };

  const handleSheetChange = (sheetName) => {
    setActiveSheet(sheetName);
    setTableData(allSheetData[sheetName]);
    setCurrentPage(1);
  };

  const uploadFile = async () => {
    if (!file) {
      toast.warning("Please select an Excel file before uploading.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      console.log(formData);
      
      const response = await customFetch.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(response?.data?.message || "File uploaded successfully");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(
        error?.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setIsUploading(false);
    }
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = tableData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(tableData.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getVisiblePages = () => {
    const visiblePages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(currentPage - Math.floor(maxVisible / 2), 1);
    let end = Math.min(start + maxVisible - 1, totalPages);

    if (end - start + 1 < maxVisible) {
      start = Math.max(end - maxVisible + 1, 1);
    }

    if (start > 1) {
      visiblePages.push(1);
      if (start > 2) {
        visiblePages.push("...");
      }
    }

    for (let i = start; i <= end; i++) {
      visiblePages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) {
        visiblePages.push("...");
      }
      visiblePages.push(totalPages);
    }

    return visiblePages;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* File Upload Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Excel File Upload
        </h2>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Excel File
            </label>
            <div className="flex items-center gap-3">
              <label className="flex flex-col items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <UploadIcon className="w-8 h-8 text-gray-500 mb-2" />
                <span className="text-sm text-gray-600">
                  {fileName || "Click to browse files"}
                </span>
                <input
                  type="file"
                  accept=".xlsx, .xls"
                  className="hidden"
                  onChange={handleFileInputChange}
                />
              </label>

              {fileName && (
                <div className="flex items-center text-green-600">
                  <CheckCircle className="mr-2" />
                  <span className="text-sm">File selected</span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={uploadFile}
            disabled={!file || isUploading}
            className={`px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 ${
              !file || isUploading
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            } transition-colors min-w-[150px]`}
          >
            {isUploading ? (
              <>
                <CircularProgress size={20} color="inherit" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <UploadIcon className="w-5 h-5" />
                <span>Upload</span>
              </>
            )}
          </button>
        </div>

        {fileName && (
          <div className="mt-4 flex items-center text-gray-600 text-sm">
            <InsertDriveFile className="mr-2" />
            <span>{fileName}</span>
          </div>
        )}
      </div>

      {/* Data Preview Section */}
      {tableData.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2 md:mb-0">
              Data Preview
            </h2>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                Total Records:{" "}
                <span className="font-semibold">{tableData.length}</span>
              </span>

              {Object.keys(allSheetData).length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Sheets:</span>
                  <div className="flex flex-wrap gap-1">
                    {Object.keys(allSheetData).map((sheetName) => (
                      <button
                        key={sheetName}
                        className={`px-3 py-1 text-sm rounded-md ${
                          activeSheet === sheetName
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        } transition-colors`}
                        onClick={() => handleSheetChange(sheetName)}
                      >
                        {sheetName}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {header.map((header, index) => (
                    <th
                      key={index}
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {header.map((header, idx) => (
                      <td
                        key={idx}
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate"
                        title={item[header]}
                      >
                        {item[header]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {currentItems.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="space-y-2">
                  {header.map((header, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span className="text-xs font-medium text-gray-500">
                        {header}
                      </span>
                      <span className="text-sm text-gray-800 text-right truncate max-w-[60%]">
                        {item[header]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
              <div className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium">{indexOfFirstItem + 1}</span> to{" "}
                <span className="font-medium">
                  {Math.min(indexOfLastItem, tableData.length)}
                </span>{" "}
                of <span className="font-medium">{tableData.length}</span>{" "}
                results
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-md ${
                    currentPage === 1
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {getVisiblePages().map((page, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      typeof page === "number" ? handlePageChange(page) : null
                    }
                    className={`w-10 h-10 rounded-md flex items-center justify-center ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : page === "..."
                        ? "cursor-default"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    disabled={page === "..."}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-md ${
                    currentPage === totalPages
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExcelUpload;
