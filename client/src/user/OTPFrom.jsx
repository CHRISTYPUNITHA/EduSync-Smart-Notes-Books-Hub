import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";

const OTPFrom = ({ length = 6, onSuccess, back, mail }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef([]);

  // Handle resend timer countdown
  useEffect(() => {
    let timer;
    if (resendDisabled && resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    } else if (resendTimer === 0) {
      setResendDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [resendDisabled, resendTimer]);

  const handleChange = (index, event) => {
    const value = event.target.value.replace(/[^0-9]/g, "");
    if (value.length > 1) return; // Prevent paste overflow

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError(false);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }

    // Auto-submit if last digit entered
    if (index === length - 1 && value) {
      const isComplete = newOtp.every((digit) => digit !== "");
      if (isComplete) handleSubmit();
    }
  };

  const handleBackspace = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasteData = event.clipboardData
      .getData("text/plain")
      .replace(/[^0-9]/g, "")
      .slice(0, length);
    if (pasteData.length === length) {
      const newOtp = [...otp];
      pasteData.split("").forEach((char, i) => {
        newOtp[i] = char;
      });
      setOtp(newOtp);
      inputRefs.current[length - 1].focus();
    }
  };

  const resendOTP = async () => {
    setLoading(true);
    try {
      await customFetch.post("/auth/resend-otp", { mail });
      toast.success("OTP resent successfully");
      setResendDisabled(true);
      setResendTimer(30);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const finalOtp = otp.join("");
    if (finalOtp.length !== length) {
      setError(true);
      toast.warn("Please enter complete OTP");
      return;
    }

    setLoading(true);
    console.log(mail,otp);
    
    try {
      const response = await customFetch.post("/auth/verify-otp", {
        email: mail?.trim().toLowerCase(),
        otp: finalOtp,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        onSuccess("CHANGE_PASSWORD");
      } else {
        setError(true);
        toast.error(response.data.message);
      }
    } catch (error) {
      setError(true);
      toast.error(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg"
    >
      <div className="text-center space-y-6">
        <motion.h2
          className="text-2xl font-bold text-gray-800"
          initial={{ y: -10 }}
          animate={{ y: 0 }}
        >
          Verify OTP
        </motion.h2>

        <p className="text-gray-600">
          We've sent a 6-digit code to
          <span className="font-medium">{mail}</span>
        </p>

        {/* OTP Input Fields */}
        <div className="flex justify-center gap-3" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <motion.input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className={`w-12 h-12 text-2xl text-center border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                error
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-200"
              }`}
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(index, e)}
              onKeyDown={(e) => handleBackspace(index, e)}
              onFocus={(e) => e.target.select()}
              disabled={loading}
              autoFocus={index === 0}
            />
          ))}
        </div>

        {/* Resend OTP */}
        <div className="text-sm text-gray-500">
          {resendDisabled ? (
            <p>Resend OTP in {resendTimer} seconds</p>
          ) : (
            <button
              onClick={resendOTP}
              disabled={loading || resendDisabled}
              className="text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50"
            >
              Resend OTP
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <motion.button
            onClick={back}
            className="px-6 py-2 text-gray-600 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            Back
          </motion.button>

          <motion.button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:from-indigo-700 hover:to-purple-700 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <>
                <CircularProgress size={20} color="inherit" />
                Verifying...
              </>
            ) : (
              "Verify OTP"
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default OTPFrom;
