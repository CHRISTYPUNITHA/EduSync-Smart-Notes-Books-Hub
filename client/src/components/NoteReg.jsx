import React, { useState } from "react";
import Title from "./Title";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import { CircularProgress } from "@mui/material";
import InputBox from "./InputBox";

const NoteReg = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    noteType: "",
    pages: "",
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
        "/admin/notes/register",
        formData
      );
      toast.success(response?.data?.message);
      setMessage(response?.data?.message);
      setFormData({
        noteType: "",
        pages:"",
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
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8">
          <Title size="lg" className="text-blue-600 mb-6">
            Note Registration
          </Title>

          {/* Message Alert */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-md ${
                message.includes("successfull")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              <p className="text-center font-medium">{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputBox
                label="Note Type"
                name="noteType"
                type="text"
                placeholder="E.g: Accounts"
                onChange={handleChange}
                required
              />

              <InputBox
                label="Pages"
                type="number"
                name="pages"
                placeholder="0"
                min="1"
                onChange={handleChange}
                required
              />

              <InputBox
                label="Price (₹)"
                type="number"
                name="price"
                placeholder="0.00"
                min="0"
                step="0.01"
                onChange={handleChange}
                required
              />

              <InputBox
                label="Stock"
                type="number"
                name="stock"
                placeholder="0"
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-1/2 lg:w-1/3 py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-all duration-200 flex items-center justify-center"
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
                  "Register Note"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteReg;
