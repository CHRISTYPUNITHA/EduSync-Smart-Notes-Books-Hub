import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  noteType: {
    type: String,
    required: true,
    unique: true,
  },
  pages: { type: Number, required: true, min: 0 },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0 },
  issuedStocks:{type:Number,default:0,min:0},
},{timestamps:true});

// Update the `updatedAt` field before saving
noteSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Indexing for better search performance
// noteSchema.index({ noteType: 1 });

export const Note = mongoose.model("Note", noteSchema);
