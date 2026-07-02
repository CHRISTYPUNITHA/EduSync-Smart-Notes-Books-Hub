import { createBrowserRouter, Navigate } from "react-router-dom";

import {
  Dashboard,
  StockRegister,
  StudentDetails,
  Students,
  Error,
  Stocks,
  ExcelUpload,
  Profile,
} from "../pages";
import App from "../App.jsx";
import StockUpdate from "../components/StockUpdate.jsx";
import StocksContext from "../context/StocksContext.jsx";
import ProtectRoute from "../user/ProtectRoute.jsx";

// Router Configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
  },
  {
    path: "dashboard",
    element: (
      <ProtectRoute>
        <StocksContext>
          <Dashboard />
        </StocksContext>
      </ProtectRoute>
    ),
    children: [
      {
        index: true,
        element: <Students />,
      },
      {
        path: "students/:id",
        element: <StudentDetails />,
      },
      {
        path: "stock/register",
        element: <StockRegister />,
      },
      {
        path: "stocks",
        element: <Stocks />,
      },
      {
        path: "file-upload",
        element: <ExcelUpload />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "stocks/update",
        element: <StockUpdate />,
      },
    ],
  },
]);

export default router;
