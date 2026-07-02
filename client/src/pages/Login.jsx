import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { InputBox, Title } from "../components";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import book_img3 from "../assets/images/note.png";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import HttpsIcon from "@mui/icons-material/Https";
import ForgetPass from "../user/ForgetPass.jsx";
import { AuthContext } from "../context/AuthProvider.jsx";

const Login = () => {
  const {LoginAuthenticate,loading} = useContext(AuthContext)
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [formErrors, setFormErrors] = useState({
    email: false,
    password: false,
  });
  const [forget, setForget] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validateForm = () => {
    const errors = {
      email: !formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
      password: formData.password.length < 6,
    };
    setFormErrors(errors);
    return !Object.values(errors).some(Boolean);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    LoginAuthenticate(formData,setFormErrors,navigate)
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#74ebd5] to-[#ACB6E5] p-4 sm:p-6">
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col md:flex-row w-full mt-40 max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden"
        style={{ minHeight: "calc(100vh - 8rem)" }}
      >
        {/* Left Side Image */}
        <motion.section
          className="hidden md:flex md:w-1/2 bg-indigo-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <img
            className="object-cover w-full h-full"
            src={book_img3}
            alt="Login visual"
            loading="eager"
          />
        </motion.section>

        {/* Right Side Login Form */}
        <motion.section
          layout
          className="w-full md:w-1/2 p-6 sm:p-8 lg:p-12 flex flex-col justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        >
          <AnimatePresence mode="wait">
            {forget === null ? (
              <>
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center mb-8"
                >
                  <Title
                    size="xl"
                    className="text-indigo-700 font-bold text-3xl md:text-4xl mb-2"
                  >
                    Admin Portal
                  </Title>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Secure access to your dashboard
                  </p>
                </motion.div>

                {/* Form */}
                <motion.form onSubmit={handleSubmit} className="space-y-6">
                  <InputBox
                    label="Email Address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    icon={<MailOutlineIcon className="h-5 w-5" />}
                    error={formErrors.email}
                    errorMessage="Please enter a valid email address"
                    required
                  />

                  <InputBox
                    label="Password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    icon={<HttpsIcon className="h-5 w-5" />}
                    error={formErrors.password}
                    errorMessage="Password must be at least 6 characters"
                    required
                  />

                  {/* Form Actions */}
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
                    <motion.button
                      type="button"
                      onClick={() => setForget("forget")}
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Forgot your password?
                    </motion.button>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-md transition-all disabled:opacity-70"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? (
                        <div className="flex items-center justify-center gap-2">
                          <CircularProgress size={20} color="inherit" />
                          <span>Authenticating...</span>
                        </div>
                      ) : (
                        "Sign In"
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              </>
            ) : (
              <ForgetPass cancel={() => setForget(null)} />
            )}
          </AnimatePresence>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default Login;
