import React, { createContext, useEffect, useState } from "react";
import customFetch from "../utilits/customFetch";
import { toast } from "react-toastify";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () =>{
    try {
      await customFetch.get('/admin/current-user')
    } catch (error) {
      toast.error("Session expired. Please login again.");
    }
  }

  const LoginAuthenticate = async (formData, setFormErrors, navigate) => {
    try {
      setLoading(true);
      await customFetch.post("/auth/login", formData);
      const response = await customFetch.get("/admin/current-user");
      if (response?.data?.success) {
        setUser(response?.data?.user);
        toast.success("Login successful");
        navigate("/dashboard");
      }
    } catch (error) {
      const message = error.response?.data?.msg || "Login failed";
      console.log(error);
      toast.error(message);
      if (message.toLowerCase().includes("email")) {
        setFormErrors((prev) => ({ ...prev, email: true }));
      } else if (message.toLowerCase().includes("password")) {
        setFormErrors((prev) => ({ ...prev, password: true }));
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(()=>{
    fetchUser()
  },[])
  return (
    <AuthContext.Provider value={{ LoginAuthenticate, loading, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
