import { StatusCodes } from "http-status-codes";
import {
  UnauthendicatedError,
  UnauthorizedError,
} from "../errors/customErrors.js";
import { verifyJWT } from "../utilits/jsonToken.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: "Login to access this resource",
      });
    }
    const { userID, role } = verifyJWT(token);
    req.user = { userID, role };
    next()
  } catch (error) {
    res.status(StatusCodes.UNAUTHORIZED).json({
      success:false,
      message:"Login to access"
    })
  }
};
