import React, { useEffect, useState } from "react";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import {
  Close as CloseIcon,
  Save as SaveIcon,
  Circle as CircularProgress,
  Inventory as InventoryIcon,
  AttachMoney as AttachMoneyIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

const StockUpdate = ({ cancel, data, type }) => {
  const [formValues, setFormValues] = useState({
    _id: "",
    title: "",
    price: "",
    stock: "",
    issuedStocks: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      if (!data) return;
      setIsLoading(true);
      try {
        const response = await customFetch.get(`admin/item/${data}`);
        const itemData = response.data;
        setFormValues({
          _id: itemData?._id || "",
          title: itemData?.title || itemData?.noteType || "",
          price: itemData?.price || "",
          stock: itemData?.stock || "",
          issuedStocks: itemData?.issuedStocks || 0,
        });
      } catch (error) {
        console.error("Error fetching item:", error);
        toast.error("Failed to load item details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchItem();
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (["price", "stock", "issuedStocks"].includes(name)) {
      if (value && isNaN(value)) return;
    }
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const updateStock = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const updatedData = {
        itemId: formValues._id,
        itemType: type,
        itemname: formValues.title,
        price: Number(formValues.price),
        stock: Number(formValues.stock),
        issuedStocks: Number(formValues.issuedStocks),
      };

      await customFetch.post(`admin/purchase-stock`, updatedData);
      toast.success("Item updated successfully");
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      console.error("Error updating stock:", error);
      toast.error(error.response?.data?.message || "Failed to update item");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full mx-4">
          <div className="flex flex-col items-center">
            <CircularProgress className="text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              Loading item details...
            </h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white/50 bg-opacity-30 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <InventoryIcon className="text-white text-2xl" />
            <h3 className="text-xl font-bold text-white">
              {formValues._id ? "Update Inventory Item" : "Add New Item"}
            </h3>
          </div>
          <button
            onClick={() => cancel(false)}
            className="text-white hover:bg-blue-700 p-1 rounded-full transition"
          >
            <CloseIcon className="text-xl" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={updateStock} className="p-6 space-y-5">
          {/* Item Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center">
              <InventoryIcon className="mr-2 text-gray-500" fontSize="small" />
              Item Name
            </label>
            <input
              type="text"
              name="title"
              value={formValues.title}
              onChange={handleChange}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                        focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="Enter item name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Price */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <AttachMoneyIcon
                  className="mr-2 text-gray-500"
                  fontSize="small"
                />
                Price
              </label>
              <div className="relative mt-1 rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">₹</span>
                </div>
                <input
                  type="number"
                  name="price"
                  value={formValues.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  className="block w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg 
                            focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Current Stock */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center">
                <TrendingUpIcon
                  className="mr-2 text-gray-500"
                  fontSize="small"
                />
                Current Stock
              </label>
              <input
                type="number"
                name="stock"
                value={formValues.stock}
                onChange={handleChange}
                required
                min="0"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                          focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                placeholder="Enter quantity"
              />
            </div>
          </div>

          {/* Issued Stock */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Issued Stock
            </label>
            <input
              type="number"
              name="issuedStocks"
              value={formValues.issuedStocks}
              onChange={handleChange}
              required
              min="0"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                        focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="Enter issued quantity"
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 mt-6">
            <button
              type="button"
              onClick={() => cancel(false)}
              disabled={isSubmitting}
              className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-medium 
                        text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 
                        focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-medium 
                        text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 
                        focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition 
                        flex items-center justify-center min-w-24"
            >
              {isSubmitting ? (
                <>
                  <Circle size={20} className="mr-2 text-white" />
                  Saving...
                </>
              ) : (
                <>
                  <SaveIcon className="mr-2" fontSize="small" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StockUpdate;
