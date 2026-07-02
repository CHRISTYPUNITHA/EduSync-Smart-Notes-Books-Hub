import React, { useState } from "react";
import { BookReg, NoteReg } from "../components";
import "../App.css";
import "../index.css";

const StockRegister = () => {
  const [selectedSection, setSelectedSection] = useState("Book");

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Section Toggle Buttons */}
      <div className="flex space-x-2 mb-8">
        <button
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
            selectedSection === "Book"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setSelectedSection("Book")}
        >
          Book Registration
        </button>
        <button
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
            selectedSection === "Note"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => setSelectedSection("Note")}
        >
          Note Registration
        </button>
      </div>

      {/* Dynamic Section Rendering */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {selectedSection === "Book" ? (
          <section className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Book Registration
            </h2>
            <BookReg />
          </section>
        ) : (
          <section className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Note Registration
            </h2>
            <NoteReg />
          </section>
        )}
      </div>
    </div>
  );
};

export default StockRegister;