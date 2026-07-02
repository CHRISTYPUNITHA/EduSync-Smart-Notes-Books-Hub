import React, { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Notification from "./Notification";

const Nav = () => {
  const [user, setUser] = useState(null);
  const [redirectToLogin, setRedirectToLogin] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const location = useLocation();

  // Navigation items configuration
  const navItems = [
    { path: "/dashboard", label: "Students" },
    { path: "/dashboard/stock/register", label: "Books & Notes" },
    { path: "/dashboard/stocks", label: "Distribution" },
  ];

  // Fetch current user
  const fetchCurrentUser = async () => {
    try {
      const response = await customFetch.get("/admin/current-user");
      setUser(response?.data?.user);
    } catch (error) {
      if (error.response?.status === 401) {
        setRedirectToLogin(true);
        toast.error("Session expired. Please login again.");
      }
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  // Close dropdown/menu when route changes
  useEffect(() => {
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        event.target.id !== "mobile-menu-button"
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const handleLogout = async () => {
    try {
      await customFetch.post("/auth/logout");
      setRedirectToLogin(true);
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  if (redirectToLogin) {
    return <Navigate to="/" />;
  }

  return (
    <nav className="bg-gradient-to-r from-[#eceff1] to-[#ede7f6] shadow-sm sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-screen-2xl">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            <Link
              to="/dashboard"
              className="text-xl sm:text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#5e35b1] to-[#3949ab]"
              aria-label="Book Distribution Dashboard"
            >
              Book Distribution
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <motion.div
                key={item.path}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm lg:text-base font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? "bg-clip-text text-transparent bg-gradient-to-r from-[#5e35b1] to-[#3949ab]"
                      : " bg-clip-text text-transparent bg-gradient-to-r from-[#5e35b1] to-[#3949ab] hover:from-purple-800 hover:to-pink-800"
                  }`}
                  aria-current={
                    location.pathname === item.path ? "page" : undefined
                  }
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <div className="z-50">
              <Notification />
            </div>

            {/* User Dropdown */}
            <div className="relative ml-2" ref={dropdownRef}>
              <motion.button
                className="flex items-center space-x-1 px-3 py-2 bg-gradient-to-l from-[#b39ddb] to-[#d1c4e9] rounded-md text-white hover:bg-indigo-900 transition-colors duration-200"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-expanded={isDropdownOpen}
                aria-label="User menu"
              >
                <span className="font-medium capitalize truncate max-w-[120px] lg:max-w-[160px] bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-purple-800">
                  {user?.name || "Guest"}
                </span>
                <motion.div
                  animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowDropDownIcon />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden z-50"
                    role="menu"
                  >
                    <Link
                      to="/dashboard/profile"
                      className="flex items-center px-4 py-3 text-gray-800 hover:bg-gray-100 transition-colors"
                      role="menuitem"
                    >
                      <AccountCircleIcon className="mr-2 text-gray-600" />
                      <span>Profile</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-3 text-left text-gray-800 hover:bg-gray-100 transition-colors"
                      role="menuitem"
                    >
                      <ExitToAppIcon className="mr-2 text-gray-600" />
                      <span>Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-10">
            <div className="md:hidden">
              <Notification />
            </div>
            <button
              id="mobile-menu-button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-md p-1"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <CloseIcon className="h-6 w-6 text-purple-800" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gradient-to-b from-[#5e35b1] to-[#3949ab]"
            role="menu"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navItems.map((item) => (
                <motion.div
                  key={item.path}
                  whileTap={{ scale: 0.98 }}
                  className="px-2"
                >
                  <Link
                    to={item.path}
                    className={`block px-4 py-3 rounded-md text-base font-medium ${
                      location.pathname === item.path
                        ? "bg-white/10 text-white"
                        : "text-indigo-100 hover:text-white hover:bg-white/5"
                    }`}
                    aria-current={
                      location.pathname === item.path ? "page" : undefined
                    }
                    role="menuitem"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-2 pb-2 border-t border-white/20">
                <div className="flex items-center px-6 py-3">
                  <AccountCircleIcon className="text-white/80 mr-3" />
                  <div className="text-sm font-medium text-white capitalize truncate max-w-[180px]">
                    {user?.name || "Guest"}
                  </div>
                </div>
                <div className="px-2 space-y-1">
                  <Link
                    to="/dashboard/profile"
                    className="block px-4 py-3 rounded-md text-base font-medium text-indigo-100 hover:text-white hover:bg-white/5"
                    role="menuitem"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-3 rounded-md text-base font-medium text-indigo-100 hover:text-white hover:bg-white/5"
                    role="menuitem"
                  >
                    <ExitToAppIcon className="mr-3" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
