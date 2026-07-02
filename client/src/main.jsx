import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./Toastify.css";
import { RouterProvider } from "react-router-dom";
import router from "./utilits/Routers.jsx";
import { ToastContainer } from "react-toastify";
import AuthProvider from "./context/AuthProvider.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" />
    </AuthProvider>
  </StrictMode>
);
