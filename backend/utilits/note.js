import bcrypt from "bcryptjs";
import { Admin } from "../model/admin.Model.js";

export const VerifyPWD = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { password } = req.body;
    const user = await Admin.findById(id);
    const VerifyPass = await bcrypt.compare(password, user.password);
    if (VerifyPass) {
      res.status(200).json({
        success: true,
        message: "password verified success",
      });
    }else{
        res.status(400).json({
            success:false,
            message:"password failed"
        })
    }
  } catch (error) {
    next(error);
  }
};
