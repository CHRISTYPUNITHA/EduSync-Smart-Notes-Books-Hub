import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollno: { type: String, required: true, unique: true },
    classname: { type: String, required: true },
    dob: { type: String, required: true },
    email: { type: String, required: true },
    contact:{type:String,requird:true},
    fees: { type: String, required: true },
    status: {
      type: String,
      enum: ["Ready to Issue", "Issued", "Overdue", "Returned"],
      default: "Ready to Issue",
    },
  },
  { timestamps: true }
);

export const Student = mongoose.model('Student',studentSchema)