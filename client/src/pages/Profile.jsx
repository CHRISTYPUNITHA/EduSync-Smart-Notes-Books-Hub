import React, { useEffect, useState } from "react";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Password from "../user/Password";
import NewAdmin from "../user/NewAdmin";
import {
  Edit as EditIcon,
  Lock as LockIcon,
  PersonAdd as PersonAddIcon,
  ChevronRight as ChevronRightIcon,
  Security as SecurityIcon,
} from "@mui/icons-material";

const Profile = () => {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);
  const [edit, setEdit] = useState(true);
  const [activeComponent, setActiveComponent] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await customFetch.get("/admin/current-user");
        setUser(response?.data?.user || {});
      } catch (error) {
        toast.error("Failed to load profile data");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleEdit = () => {
    setEdit(false);
  };

  const handleCancel = () => {
    setEdit(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      const response = await customFetch.put(`/auth/update/${user?._id}`, data);
      toast.success(response?.data?.message || "Profile updated successfully");
      setEdit(true);
      const updatedUser = await customFetch.get("/admin/current-user");
      setUser(updatedUser?.data?.user || {});
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 max-w-6xl">
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md transition-all duration-200 ease-in-out hover:shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Admin Profile
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage your account settings
            </p>
          </div>
          {edit && (
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 ease-in-out flex items-center shadow-sm hover:shadow-md"
            >
              <EditIcon className="mr-2" style={{ fontSize: 20 }} />
              Edit Profile
            </button>
          )}
        </div>

        <div className="md:flex gap-8">
          {/* Profile Information Section */}
          <section className="md:w-1/2">
            <form onSubmit={handleSubmit}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={user?.name}
                    disabled={edit}
                    className={`w-full px-4 py-2.5 rounded-md border ${
                      edit
                        ? "bg-gray-50 text-gray-600 border-gray-200"
                        : "bg-white border-gray-300 focus:border-blue-500"
                    } focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 transition-all duration-150 ease-in-out`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={user?.email}
                    disabled={edit}
                    className={`w-full px-4 py-2.5 rounded-md border ${
                      edit
                        ? "bg-gray-50 text-gray-600 border-gray-200"
                        : "bg-white border-gray-300 focus:border-blue-500"
                    } focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 transition-all duration-150 ease-in-out`}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact
                  </label>
                  <input
                    type="text"
                    name="contact"
                    defaultValue={user?.contact}
                    disabled={edit}
                    className={`w-full px-4 py-2.5 rounded-md border ${
                      edit
                        ? "bg-gray-50 text-gray-600 border-gray-200"
                        : "bg-white border-gray-300 focus:border-blue-500"
                    } focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 transition-all duration-150 ease-in-out`}
                  />
                </div>
              </div>

              {!edit && (
                <div className="flex space-x-3 mt-8">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200 ease-in-out shadow-sm hover:shadow-md flex-1 sm:flex-none"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200 ease-in-out shadow-sm hover:shadow-md flex-1 sm:flex-none"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </section>

          {/* Actions Section */}
          <section className="md:w-1/2 md:border-l md:border-gray-200 md:pl-8 mt-8 md:mt-0">
            {activeComponent === "password" ? (
              <Password back={() => setActiveComponent(null)} data={user} />
            ) : activeComponent === "admin" ? (
              <NewAdmin back={() => setActiveComponent(null)} data={user} />
            ) : (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 mb-1">
                    Account Actions
                  </h2>
                  <p className="text-sm text-gray-500">
                    Manage your account security and permissions
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <button
                    onClick={() => setActiveComponent("password")}
                    className="flex items-center px-4 py-3 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-all duration-200 ease-in-out border border-blue-100 hover:border-blue-200"
                  >
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <LockIcon
                        className="text-blue-600"
                        style={{ fontSize: 20 }}
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Change Password</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Update your account password
                      </p>
                    </div>
                    <ChevronRightIcon
                      className="ml-auto text-gray-400"
                      style={{ fontSize: 20 }}
                    />
                  </button>

                  <button
                    onClick={() => setActiveComponent("admin")}
                    className="flex items-center px-4 py-3 bg-purple-50 text-purple-700 rounded-md hover:bg-purple-100 transition-all duration-200 ease-in-out border border-purple-100 hover:border-purple-200"
                  >
                    <div className="bg-purple-100 p-2 rounded-full mr-3">
                      <PersonAddIcon
                        className="text-purple-600"
                        style={{ fontSize: 20 }}
                      />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">Add New Admin</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Create a new administrator account
                      </p>
                    </div>
                    <ChevronRightIcon
                      className="ml-auto text-gray-400"
                      style={{ fontSize: 20 }}
                    />
                  </button>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-md border border-gray-200">
                  <div className="flex items-start">
                    <SecurityIcon
                      className="text-gray-400 mr-3 mt-0.5"
                      style={{ fontSize: 18 }}
                    />
                    <div>
                      <h3 className="font-medium text-gray-700 mb-1">
                        Account Security
                      </h3>
                      <p className="text-sm text-gray-600 mb-1">
                        Last updated: {new Date().toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        Your account information is securely encrypted
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;