import React from "react";
import { motion } from "framer-motion";
import logo1 from "../assets/images/erode-arts-college-logo.webp";
import logo2 from "../assets/images/erode-arts-college-50-years-logo.webp";

const Header = () => {
  // Fluid typography values
  const collegeNameSize = "clamp(1.25rem, 2vw + 0.5rem, 1.875rem)"; // 20px-30px
  const subTextSize = "clamp(0.75rem, 0.5vw + 0.625rem, 0.875rem)"; // 12px-14px
  const systemNameSize = "clamp(1rem, 1.5vw + 0.25rem, 1.25rem)"; // 16px-20px
  const logoHeight = "clamp(3rem, 4vw + 1rem, 4rem)"; // 48px-64px

  return (
    <header className="bg-gradient-to-br from-[#1c92d2] to-[#f2fcfe] shadow-sm sticky top-0 z-50">
      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 md:py-4">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Logo and College Name Container */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 lg:gap-12 xl:gap-16">
            {/* College Logo - Animated */}
            <motion.img
              src={logo1}
              alt="Erode Arts College Logo"
              className="hidden sm:block"
              style={{ height: logoHeight }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            />

            {/* College Name - Center aligned */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1
                className="font-bold text-red-700 leading-tight"
                style={{ fontSize: collegeNameSize }}
              >
                ERODE ARTS & SCIENCE COLLEGE
              </h1>
              <p
                className="text-gray-600 mt-1 md:mt-2"
                style={{ fontSize: subTextSize }}
              >
                Autonomous (Co-Education)
              </p>
            </motion.div>

            {/* Anniversary Logo - Animated */}
            <motion.img
              src={logo2}
              alt="50 Years Logo"
              className="hidden sm:block"
              style={{ height: logoHeight }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Sub Header */}
      <motion.div
        className="bg-gradient-to-r from-blue-50 to-gray-50 py-2 md:py-3 border-t border-gray-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="container mx-auto px-4">
          <h2
            className="text-center font-semibold text-blue-900"
            style={{ fontSize: systemNameSize }}
          >
            Books & Notes Distribution Management System
          </h2>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
