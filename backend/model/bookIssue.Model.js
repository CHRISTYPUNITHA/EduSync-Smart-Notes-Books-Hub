import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student", 
    required: true,
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book", 
  },
  note: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Note", 
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  price:{
    type:Number,
    required:true,
    min:0
  },
  issueDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["Issued", "Returned", "Overdue"],
    default: "Issued",
  },
});

export const Issue = mongoose.model("Issue", issueSchema);
