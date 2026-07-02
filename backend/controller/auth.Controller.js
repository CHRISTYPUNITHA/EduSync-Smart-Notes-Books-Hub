import { Student } from "../model/student.Model.js";
import { StatusCodes } from "http-status-codes";
import { Admin } from "../model/admin.Model.js";
import bcrypt from "bcryptjs";
import moment from "moment";
import {
  BadRequestError,
  NotFoundError,
  UnauthendicatedError,
} from "../errors/customErrors.js";
import { createJWT } from "../utilits/jsonToken.js";
import sendResetOTP from "../middleware/sendMail.js";
import OTP from "../model/OTP.Model.js";
import crypto from "crypto";

export const AdminRegister = async (req, res, next) => {
  try {
    const { name, email, password, contact } = req.body || {};

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new Admin({ name, email, password: hashedPassword, contact });

    await user.save();
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Admin created successfully",
      user: user,
    });
  } catch (error) {
    console.log(error);
    next();
  }
};

export const AdminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new BadRequestError("Email and Password required");
    }
    const user = await Admin.findOne({ email });
    if (!user) {
      throw new UnauthendicatedError("Invalid credentials");
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);
    if (!isMatchPassword) {
      throw new UnauthendicatedError("Invalid credentials");
    }

    const token = createJWT({ userID: user._id, role: user.role });

    const oneDay = 1000 * 60 * 60 * 24; // 1 day in milliseconds
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(Date.now() + oneDay),
    });

    // Send success response
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Admin logged in successfully",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
export const AdminLogout = async (req, res, next) => {
  try {
    res
      .clearCookie("token", {
        httpOnly: true,
        sameSite: "Strict",
      })
      .status(StatusCodes.OK)
      .json({ message: "Logout Sucessfull" });
  } catch (error) {
    next(error);
  }
};

export const RegisterStudent = async (req, res, next) => {
  try {
    const { name, rollno, classname, dob, email, paid } = req.body;

    let user = await Student.findOne({ rollno });
    if (user) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Student Already Registered",
      });
    }

    const DOB = moment(dob, "DD-MM-YYYY").format("L");

    user = new Student({
      name,
      rollno,
      classname,
      dob: DOB,
      email,
      paid,
    });

    await user.save();

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Student Register Successful",
      student: user,
    });
  } catch (error) {
    next(error);
  }
};

export const StudentUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, rollno, classname, dob, email, paid, phone } = req.body;
    const user = await Student.findByIdAndUpdate(id, {
      name: name,
      rollno: rollno,
      classname: classname,
      dob: dob,
      email: email,
      paid: paid,
      phone: phone,
    });
    if (!user) {
      res.status(400).json({
        success: false,
        message: "student not found",
      });
    }
    await user.save();
    res.status(200).json({
      success: true,
      message: "Student updated successfully!",
    });
  } catch (error) {
    next(error);
  }
};

export const AdminUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, phone } = req.body;
    const user = await Admin.findByIdAndUpdate(id, {
      name: name,
      email: email,
      contact: phone,
    });
    if (!user) {
      throw new NotFoundError("user not found");
    }
    res.status(StatusCodes.OK).json({
      success: true,
      message: "user details update successful",
      user,
    });
  } catch (error) {
    next(error);
  }
};
export const ResetPassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { email } = req.body;

    if (!id || !email) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Both ID and email are required",
      });
    }

    const cleanedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanedEmail)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const user = await Admin.findOne({ _id: id, email: cleanedEmail }).select(
      "_id email"
    );
    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No account found with provided credentials",
      });
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await OTP.findOneAndUpdate(
      { email: cleanedEmail },
      { otp, expiresAt: otpExpiry, attempts: 0 },
      { upsert: true, new: true }
    );

    await sendResetOTP(cleanedEmail, otp);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "OTP sent successfully",
      data: {
        email: cleanedEmail,
        otpExpiry: otpExpiry.toISOString(),
      },
    });
  } catch (error) {
    console.error(`Password reset error for ${req.body.email}:`, error);
    if (error.name === "CastError") {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Invalid user ID format",
      });
    }

    next(error);
  }
};
export const ForgetPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const cleanedEmail = email.trim().toLowerCase();

    const user = await Admin.findOne({ email: cleanedEmail });
    if (!user) {
      throw new BadRequestError("Invalid email address");
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    await OTP.create({ email: cleanedEmail, otp });

    await sendResetOTP(cleanedEmail, otp);

    res.status(200).json({ success: true, message: "OTP sent successfully!" });
  } catch (error) {
    next(error);
  }
};
export const VerifyOTP = async (req, res, next) => {
  try {
    console.log(req.body);
    
    const { email, otp } = req.body;

    if (!email || !otp) {
      throw new BadRequestError("Both email and OTP are required");
    }

    const cleanedEmail = email.trim().toLowerCase();

    const otpRecord = await OTP.findOne({
      email: cleanedEmail,
      expiresAt: { $gt: new Date() },
    });

    if (!otpRecord) {
      throw new BadRequestError("OTP not found or expired");
    }

    if (otpRecord.attempts >= 5) {
      throw new BadRequestError("Too many attempts. Please request a new OTP");
    }

    if (otpRecord.otp !== otp.toString()) {
      await OTP.updateOne({ _id: otpRecord._id }, { $inc: { attempts: 1 } });
      const remainingAttempts = 5 - (otpRecord.attempts + 1);
      throw new BadRequestError(
        `Invalid OTP. ${remainingAttempts} attempts remaining`
      );
    }

    await OTP.deleteOne({ _id: otpRecord._id });

    res.status(200).json({
      success: true,
      message: "OTP verified successfully",
      data: {
        email: cleanedEmail,
        verifiedAt: new Date(),
      },
    });
  } catch (error) {
    next(error);
  }
};
export const newPassword = async (req, res, next) => {
  try {
    const { email, password, confirm } = req.body;
    console.log(email, password, confirm);
    let user = await Admin.findOne({ email });
    if (password !== confirm) {
      throw new BadRequestError("Password and Confirm Password do not match!");
    }
    if (password.length < 8) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Password must be at least 8 characters long!",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    user = await Admin.findByIdAndUpdate(
      user._id,
      { password: hashedPassword },
      { new: true }
    );
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (error) {
    next(error);
  }
};
export const changePassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { password, confirm } = req.body;

    if (password !== confirm) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Password and Confirm Password do not match!",
      });
    }

    if (password.length < 8) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Password must be at least 8 characters long!",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await Admin.findByIdAndUpdate(
      id,
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "User not found!",
      });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (error) {
    next(error);
  }
};
