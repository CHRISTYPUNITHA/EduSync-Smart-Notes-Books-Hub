import mongoose from "mongoose";
import validator from "validator";

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    validate: {
      validator: validator.isEmail,
      message: (props) => `${props.value} is not a valid email address`,
    },
  },
  otp: {
    type: String,
    required: [true, "OTP is required"],
    minlength: [6, "OTP must be exactly 6 characters"],
    maxlength: [6, "OTP must be exactly 6 characters"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600, // Automatically delete after 10 minutes (in seconds)
  },
  attempts: { type: Number, default: 0 },
  expiresAt: { type: Date },
});
export default mongoose.model("OTP", otpSchema);
