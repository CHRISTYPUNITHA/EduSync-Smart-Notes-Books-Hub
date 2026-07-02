import { body, validationResult } from "express-validator";
import {
  BadRequestError,
  UnauthendicatedError,
  UnauthorizedError,
  NotFoundError,
} from "../errors/customErrors.js";
import { Admin } from "../model/admin.Model.js";

const withValidationError = (validateValue) => {
  return [
    validateValue,
    (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);
        return next(new BadRequestError(errorMessages.join(", ")));
      }
      next();
    },
  ];
};

export const AdminRegistrationInput = withValidationError([
  body("name").notEmpty().withMessage("name field is required"),
  body("email")
    .notEmpty()
    .withMessage("Email field is required")
    .isEmail()
    .withMessage("invalid Email format")
    .custom(async (email) => {
      const user = await Admin.findOne({ email });
      if (user) {
        throw new BadRequestError("Email Already Registered");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("password field is required")
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters long"),
  body("contact").notEmpty().withMessage("contact filed is required").isMobilePhone().withMessage("number is not valid")
]);

export const AdminLoginInput = withValidationError([
  body("email")
    .notEmpty()
    .withMessage("email field is required")
    .isEmail()
    .withMessage("invalid Email format"),
  body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters long"),
]);