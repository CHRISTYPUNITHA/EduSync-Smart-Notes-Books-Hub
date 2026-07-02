import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
  isbn:{
    type:String,
    required:true,
    unique:true
  },
  title: {
    type: String,
    required: true,
  },
  author: { type: String, required: true, trim: true },
  published: { type: Number, required: true },
  publisher: { type: String, trim: true,required:true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, default: 0, min: 0 },
  issuedStocks:{type:Number,default:0,min:0}
},{timestamps:true});

bookSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Indexing for better search performance
// bookSchema.index({ title: 1 });

export const Book = mongoose.model("Book", bookSchema);
