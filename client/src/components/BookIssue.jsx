import React, { useEffect, useRef, useState } from "react";
import customFetch from "../utilits/customFetch";
import Select from "react-select";
const BookIssue = () => {
  const [books, setBooks] = useState([]); // Books list
  const [selectedBook, setSelectedBook] = useState(null); // Selected book
  const [details, setDetails] = useState({ price: "0" }); // Book details

  // Fetch books from API
  useEffect(() => {
    const booklist = async () => {
      try {
        const response = await customFetch.get("/admin/books");      
        setBooks(response?.data?.books || []);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    booklist();
  }, []);

  // Fetch item details when book is selected
  useEffect(() => {
    if (selectedBook) {
      searchItem(selectedBook.value);
    }
  }, [selectedBook]);

  const searchItem = async (bookTitle) => {
    try {
      const response = await customFetch.get(`/admin/item/${bookTitle}`);
      setDetails(response?.data || { price: "0" });
    } catch (error) {
      console.error("Error fetching book details:", error);
    }
    };    
  // Convert book list to options for react-select
  const bookOptions = books.map((book) => ({
    value: book.title,
    label: book.title,
  }));

  return (
    <>
      <div className="space-y-4">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">
            Book Title
          </label>
          <Select
            className="mt-2"
            options={bookOptions}
            placeholder="Search for a book..."
            isSearchable
            value={selectedBook}
            onChange={setSelectedBook}
            name="title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Price
          </label>
          <input
            type="text"
            name="price"
            className="mt-1 p-2 block cursor-not-allowed w-full text-gray-950 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            value={
              details && details.price !== undefined ? details?.price : "0"
            }
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Quantity
          </label>
          <input
            type="text"
            name="quantity"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Issue Date
          </label>
          <input
            type="date"
            name="issueDate"
            className="mt-1 p-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
      </div>
    </>
  );
};

export default BookIssue;
