import React, { useState } from "react";
import customFetch from "../utilits/customFetch";
import Title from "./Title";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import InputBox from "./InputBox";

const BookReg = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    isbn: "",
    title: "",
    author: "",
    published: "",
    publisher: "",
    price: "",
    stock: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await customFetch.post(
        "/admin/books/register",
        formData
      );
      toast.success(response?.data?.message);
      setMessage(response?.data?.message);
      setFormData({
        isbn: "",
        title: "",
        author: "",
        published: "",
        publisher: "",
        price: "",
        stock: "",
      });
    } catch (error) {
      console.error(error);
      setMessage(error?.response?.data?.msg || "something wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
        <div className="p-6">
          <Title size="lg" className="text-blue-600 mb-6">
            Book Registration
          </Title>

          {message && (
            <div
              className={`mb-6 p-4 rounded-md ${
                message.includes("successfully")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              <p className="text-center font-medium">{message}</p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid lg:grid-cols-3 md:grid-cols-2 gap-6"
          >
            <InputBox
              label="ISBN number"
              placeholder="E.g: 9780-134685-991"
              name="isbn"
              onChange={handleChange}
              required
            />
            <InputBox
              label="Book name"
              placeholder="E.g: Tamil"
              name="title"
              onChange={handleChange}
              required
            />
            <InputBox
              label="Author"
              placeholder="E.g: Author name"
              name="author"
              onChange={handleChange}
              required
            />
            <InputBox
              label="Published Year"
              placeholder="E.g: 2014"
              name="published"
              type="number"
              min="1900"
              max={new Date().getFullYear()}
              onChange={handleChange}
              required
            />
            <InputBox
              label="Publisher"
              placeholder="E.g: LIFCO Publishers Pvt Ltd"
              name="publisher"
              onChange={handleChange}
              required
            />
            <div className="lg:col-span-1 md:col-span-2 grid grid-cols-2 gap-6">
              <InputBox
                label="Price"
                placeholder="0.00"
                name="price"
                type="number"
                step="0.01"
                min="0"
                onChange={handleChange}
                required
              />
              <InputBox
                label="Stocks"
                placeholder="0"
                name="stock"
                type="number"
                min="0"
                onChange={handleChange}
                required
              />
            </div>

            <div className="md:col-span-2 lg:col-span-3 mt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-1/2 lg:w-1/3 mx-auto py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-all duration-200 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <CircularProgress
                      size={20}
                      color="inherit"
                      className="mr-2"
                    />
                    <span>Submitting...</span>
                  </>
                ) : (
                  "Register Book"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookReg;
