import mongoose from "mongoose";
import { Book } from "./book.Model.js";
import { Note } from "./note.Model.js";

const stockHistorySchema = new mongoose.Schema({
  itemType: {
    type: String,
    enum: ["Book", "Note"],
    required: true,
  },
  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: "itemType", 
    required: true,
  },
  transactionType: {
    type: String,
    enum: ["Purchased", "Issued", "Returned"],
    required: true,
  },
  stock: {
    type: Number,
    // required: true,
    min: 1,
  },
  quantity:{
    type:Number,
    default:0
  },
},{timestamps:true});

export const StockHistory = mongoose.model("StockHistory", stockHistorySchema);
