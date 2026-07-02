import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const InputBox = ({
  label,
  type = "text",
  placeholder = "",
  loading = false,
  name,
  value,
  onChange,
  required = false,
  icon,
  disabled = false,
  error = false,
  errorMessage = "",
  success = false,
  className = "",
  ...props
}) => {
  // Fluid typography and spacing calculations
  const fontSize = "clamp(0.875rem, 0.5vw + 0.75rem, 1rem)"; // 14px-16px
  const horizontalPadding = "clamp(1rem, 1vw + 0.75rem, 1.25rem)"; // 16px-20px
  const verticalPadding = "clamp(0.75rem, 0.5vw + 0.625rem, 1rem)"; // 12px-16px
  const iconPadding = "clamp(0.75rem, 0.5vw + 0.625rem, 1rem)"; // 12px-16px

  return (
    <div className={`w-full ${className}`}>
      {/* Accessible label with proper association */}
      {label && (
        <motion.label
          htmlFor={name}
          className={`block mb-2 text-sm font-medium transition-colors duration-200 ${
            error
              ? "text-red-600"
              : success
              ? "text-green-600"
              : "text-gray-700"
          }`}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </motion.label>
      )}

      {/* Input container with precise scaling and interactions */}
      <motion.div
        className={`flex items-center border rounded-lg shadow-sm bg-white focus-within:ring-2 focus-within:ring-opacity-50 transition-all duration-200 ${
          error
            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-200"
            : success
            ? "border-green-500 focus-within:border-green-500 focus-within:ring-green-200"
            : "border-gray-300 hover:border-gray-400 focus-within:border-indigo-500 focus-within:ring-indigo-200"
        }`}
        whileHover={!disabled ? { scale: 1.005 } : {}}
        transition={{ duration: 0.15 }}
      >
        {/* Icon with dynamic padding and proper alignment */}
        {icon && (
          <motion.div
            className={`flex items-center ${
              error
                ? "text-red-500"
                : success
                ? "text-green-500"
                : "text-gray-400"
            }`}
            style={{
              paddingLeft: iconPadding,
              paddingRight: "0.5rem",
            }}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            {React.cloneElement(icon, {
              className: "w-5 h-5",
            })}
          </motion.div>
        )}

        {/* Input element with fluid typography and precise proportions */}
        <input
          type={type}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          className={`w-full bg-transparent outline-none placeholder-gray-400 ${
            error
              ? "text-red-600"
              : success
              ? "text-green-600"
              : "text-gray-700"
          } ${disabled || loading ? "cursor-not-allowed opacity-70" : ""}`}
          style={{
            fontSize,
            paddingTop: verticalPadding,
            paddingBottom: verticalPadding,
            paddingLeft: icon ? "0.5rem" : horizontalPadding,
            paddingRight: horizontalPadding,
            minHeight: "calc(1.5em + 2 * " + verticalPadding + ")",
          }}
          placeholder={placeholder}
          disabled={disabled || loading}
          required={required}
          aria-label={label || placeholder || name}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error && name ? `${name}-error` : undefined}
          aria-busy={loading ? "true" : "false"}
          {...props}
        />
      </motion.div>

      {/* Error/Success message with proper ARIA association */}
      {(error || success) && (
        <motion.p
          id={`${name}-${error ? "error" : "success"}`}
          className={`mt-2 text-sm ${
            error ? "text-red-600" : "text-green-600"
          }`}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {errorMessage}
        </motion.p>
      )}
    </div>
  );
};

InputBox.propTypes = {
  label: PropTypes.string,
  type: PropTypes.oneOf([
    "text",
    "password",
    "email",
    "number",
    "tel",
    "url",
    "search",
    "date",
    "time",
    "datetime-local",
  ]),
  placeholder: PropTypes.string,
  loading: PropTypes.bool,
  name: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  required: PropTypes.bool,
  icon: PropTypes.element,
  disabled: PropTypes.bool,
  error: PropTypes.bool,
  errorMessage: PropTypes.string,
  success: PropTypes.bool,
  className: PropTypes.string,
};

export default InputBox;