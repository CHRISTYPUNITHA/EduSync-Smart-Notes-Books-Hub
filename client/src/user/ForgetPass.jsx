import React, { useState } from "react";
import { motion } from "framer-motion";
import { InputBox, Title } from "../components";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import HttpsIcon from "@mui/icons-material/Https";
import OTPFrom from "./OTPFrom";
import { toast } from "react-toastify";
import customFetch from "../utilits/customFetch";
import CircularProgress from "@mui/material/CircularProgress";

const ForgetPass = ({ cancel }) => {
  const [formData, setFormData] = useState({ email: "" });
  const [verify, setVerify] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    email: false,
    password: false,
    confirm: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const validateEmail = () => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    setErrors((prev) => ({ ...prev, email: !isValid }));
    return isValid;
  };

  const validatePassword = (password, confirm) => {
    const newErrors = {
      password: password.length < 8,
      confirm: password !== confirm,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleOtp = async (e) => {
    e.preventDefault();
    if (!validateEmail()) return;

    setLoading(true);
    try {
      const response = await customFetch.post(
        `/auth/forget-password/`,
        formData
      );
      toast.success(response?.data?.message);
      setVerify("OTP");
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    const formValues = new FormData(e.target);
    const { password, confirm } = Object.fromEntries(formValues.entries());

    if (!validatePassword(password, confirm)) return;
   
    setLoading(true);
    try {
      const response = await customFetch.put(`/auth/new-password/`, {
        email: formData.email, // ✅ Use state instead of new FormData
        password,
        confirm,
      });

      toast.success(response?.data?.message);
      setTimeout(() => window.location.reload(), 2000);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Password change failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {verify === null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Title size="xl" className="text-indigo-700 mb-6 text-center">
            Reset Password
          </Title>

          <div className="space-y-6">
            <InputBox
              label="Email Address"
              placeholder="Enter your registered email"
              value={formData.email}
              name="email"
              type="email"
              onChange={handleChange}
              icon={<MailOutlineIcon className="h-5 w-5 text-gray-400" />}
              error={errors.email}
              errorMessage="Please enter a valid email address"
              required
              autoComplete="email"
            />

            <div className="flex justify-between pt-2">
              <motion.button
                onClick={cancel}
                className="px-6 py-2 text-gray-600 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>

              <motion.button
                onClick={handleOtp}
                disabled={loading}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 transition-colors disabled:opacity-70"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <CircularProgress size={20} color="inherit" />
                    <span>Sending...</span>
                  </div>
                ) : (
                  "Send OTP"
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {verify === "OTP" && (
        <OTPFrom
          back={cancel}
          email={formData.email}
          onSuccess={() => setVerify("CHANGE_PASSWORD")}
        />
      )}

      {verify === "CHANGE_PASSWORD" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          <Title size="xl" className="text-indigo-700 mb-6 text-center">
            Set New Password
          </Title>

          <form method="post" onSubmit={handlePassword}>
            <div className="space-y-4">
              <InputBox
                label="New Password"
                type="password"
                name="password"
                placeholder="Enter new password (min 8 characters)"
                icon={<HttpsIcon className="h-5 w-5 text-gray-400" />}
                error={errors.password}
                errorMessage="Password must be at least 8 characters"
                required
                autoComplete="new-password"
              />

              <InputBox
                label="Confirm Password"
                type="password"
                name="confirm"
                placeholder="Confirm your new password"
                icon={<HttpsIcon className="h-5 w-5 text-gray-400" />}
                error={errors.confirm}
                errorMessage="Passwords do not match"
                required
                autoComplete="new-password"
              />

              <div className="flex justify-between pt-4">
                <motion.button
                  type="button"
                  onClick={cancel}
                  className="px-6 py-2 text-gray-600 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 transition-colors disabled:opacity-70"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <CircularProgress size={20} color="inherit" />
                      <span>Updating...</span>
                    </div>
                  ) : (
                    "Update Password"
                  )}
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ForgetPass;
