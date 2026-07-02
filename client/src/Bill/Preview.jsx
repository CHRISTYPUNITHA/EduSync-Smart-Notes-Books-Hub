import React from "react";


// Sample Data
const billData = [
  {
    date: "28/3/2025",
    isbn: "978-1-491-95029-6",
    title: "Learning React",
    transactionType: "Returned",
    quantity: 1,
    price: 150,
    totalCost: 150,
  },
  {
    date: "28/3/2025",
    isbn: "978-1-491-95029-6",
    title: "Learning React",
    transactionType: "Returned",
    quantity: 1,
    price: 150,
    totalCost: 150,
  },
  {
    date: "28/3/2025",
    isbn: "978-1-449-33181-8",
    title: "JavaScript: The Good Parts",
    transactionType: "Purchased",
    quantity: -26,
    price: 70,
    totalCost: -1820,
  },
  {
    date: "29/3/2025",
    isbn: "978-1-449-33181-8",
    title: "JavaScript: The Good Parts",
    transactionType: "Purchased",
    quantity: 28,
    price: 70,
    totalCost: 1960,
  },
];


const Preview = () => {
    return (
      <>
        <div className="text-center p-4 border-b">
          <img
            src="/path-to-header-image.png" // Replace with actual image path
            alt="College Logo"
            className="w-full h-20 object-cover mb-2"
          />
          <h2 className="text-xl font-bold text-red-600">
            ERODE ARTS & SCIENCE COLLEGE
          </h2>
          <p className="text-sm text-gray-600">Autonomous (Co-Education)</p>
          <h3 className="text-lg font-semibold text-blue-800">
            Books & Notes Distribution Management System
          </h3>
        </div>
        <div className="container mx-auto p-5">
          <table className="w-full border-collapse border border-gray-300 shadow-lg">
            {/* Table Header */}
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Date</th>
                <th className="p-3 border">ISBN</th>
                <th className="p-3 border">Item</th>
                <th className="p-3 border">Transaction</th>
                <th className="p-3 border">Qty</th>
                <th className="p-3 border">Price</th>
                <th className="p-3 border">Total</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {billData.map((item, index) => (
                <tr key={index} className="text-center bg-gray-100">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border">{item.date}</td>
                  <td className="p-3 border">{item.isbn}</td>
                  <td className="p-3 border">{item.title}</td>
                  <td
                    className={`p-3 border text-white font-semibold rounded-lg ${
                      item.transactionType === "Returned"
                        ? "bg-orange-500"
                        : "bg-green-500"
                    }`}
                  >
                    {item.transactionType}
                  </td>
                  <td className="p-3 border">{item.quantity}</td>
                  <td className="p-3 border">${item.price}</td>
                  <td className="p-3 border">${item.totalCost}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Print Button */}
          <button
            onClick={() => window.print()}
            className="mt-5 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-700"
          >
            Print Bill
          </button>
        </div>
      </>
    );
};

export default Preview;
