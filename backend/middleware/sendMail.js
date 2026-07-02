import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Load environment variables once at startup
dotenv.config();

// Cache the transporter instance for reuse
let transporter;

// Email template for better maintainability
const emailTemplate = (otp) => `
  <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
    <h2 style="text-align: center; color: #333;">Password Reset Request</h2>
    <p style="font-size: 16px; color: #555;">
      You requested to reset your password for your <b>Book & Note Distribution System</b> account.
    </p>
    <p style="font-size: 18px; text-align: center; font-weight: bold; color: #2d89ef;">
      Your OTP Code: <span style="background: #f4f4f4; padding: 10px 15px; border-radius: 4px; display: inline-block;">${otp}</span>
    </p>
    <p style="font-size: 14px; color: #777;">
      This OTP is valid for <b>10 minutes</b>. Do not share this code with anyone.
    </p>
    <hr style="border: none; border-top: 1px solid #ddd; margin-top: 20px;">
    <p style="font-size: 12px; color: #999; text-align: center;">
      If you did not request this, please ignore this email.
    </p>
  </div>
`;

// Initialize transporter with connection pooling
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      pool: true, // Use connection pooling
      maxConnections: 5, // Maximum concurrent connections
      maxMessages: 100, // Max messages per connection
      auth: {
        user: process.env.GMAIL,
        pass: process.env.APP_PASS,
      },
    });

    // Verify connection on startup
    transporter.verify((error) => {
      if (error) {
        console.error("Error verifying transporter:", error);
      } else {
        console.log("Email server connection verified");
      }
    });
  }
  return transporter;
};

// Function to send a password reset OTP email
const sendResetOTP = async (to, otp) => {
  try {
    const mailOptions = {
      from: `"Book Management System" <${
        process.env.EMAIL_USER || process.env.GMAIL
      }>`,
      to,
      subject: "Password Reset Request",
      text: `Your OTP for password reset is: ${otp}. This OTP is valid for 10 minutes.`,
      html: emailTemplate(otp),
      priority: "high", // Mark as high priority
    };

    const info = await getTransporter().sendMail(mailOptions);
    console.log(`Email sent to ${to}: ${info.messageId}`);
    return { success: true, message: "OTP sent successfully!" };
  } catch (error) {
    console.error(`Error sending email to ${to}:`, error);
    return {
      success: false,
      message: "Failed to send OTP email",
      error: error.message,
    };
  }
};

export default sendResetOTP;
