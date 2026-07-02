import React, { useState } from "react";
import OTPFrom from "./OTPFrom";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import {
  ArrowBack as ArrowBackIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  LockReset as LockResetIcon,
  Send as SendIcon,
  Security as SecurityIcon,
} from "@mui/icons-material";

const Password = ({ back, data, disabled }) => {
  const [activeComponent, setActiveComponent] = useState(null);
  const [sendmail, setSendMail] = useState({
    email: data?.email,
  });

  const handleOtp = async (e) => {
    e.preventDefault();

    console.log(sendmail);
    
    setActiveComponent("OTP");    
    try {
      const response = await customFetch.post(
        `/auth/reset-password/${data?._id}`,
        sendmail
      );
      toast.success(response?.data?.message);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const pass = Object.fromEntries(formData.entries());
    try {
      const response = await customFetch.put(
        `/auth/change-password/${data?._id}`,
        pass
      );
      toast.success(response?.data?.message);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden p-6">
      <div className="text-center mb-6">
        <div className="flex justify-center mb-2">
          <SecurityIcon className="text-blue-600" style={{ fontSize: 40 }} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">
          {activeComponent === "CHANGE_PASSWORD"
            ? "Change Password"
            : "Password Reset"}
        </h2>
        <p className="text-gray-600 mt-1">
          {activeComponent === "CHANGE_PASSWORD"
            ? "Enter your new password"
            : "Secure your account with password reset"}
        </p>
      </div>

      {activeComponent === null && (
        <section className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <EmailIcon
                className="mr-2 text-gray-500"
                style={{ fontSize: 18 }}
              />
              Email Address
            </label>
            <input
              value={sendmail.email}
              onChange={(e) =>
                setSendMail({ ...sendmail, email: e.target.value })
              }
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              type="email"
              disabled={disabled}
            />
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={back}
              className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200"
            >
              <ArrowBackIcon className="mr-1" style={{ fontSize: 18 }} />
              Cancel
            </button>
            <button
              onClick={handleOtp}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              <SendIcon className="mr-1" style={{ fontSize: 18 }} />
              Send OTP
            </button>
          </div>
        </section>
      )}

      {activeComponent === "OTP" && (
        <section className="mt-4">
          <OTPFrom back={back} onSuccess={setActiveComponent} mail={sendmail?.email} />
        </section>
      )}

      {activeComponent === "CHANGE_PASSWORD" && (
        <section>
          <form onSubmit={handlePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                <LockIcon
                  className="mr-2 text-gray-500"
                  style={{ fontSize: 18 }}
                />
                New Password
              </label>
              <input
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                type="password"
                placeholder="Enter your new password"
                name="password"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                <LockIcon
                  className="mr-2 text-gray-500"
                  style={{ fontSize: 18 }}
                />
                Confirm Password
              </label>
              <input
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                type="password"
                placeholder="Confirm your password"
                name="confirm"
                required
              />
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={back}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200"
              >
                <ArrowBackIcon className="mr-1" style={{ fontSize: 18 }} />
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
              >
                <LockResetIcon className="mr-1" style={{ fontSize: 18 }} />
                Change Password
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
};

export default Password;