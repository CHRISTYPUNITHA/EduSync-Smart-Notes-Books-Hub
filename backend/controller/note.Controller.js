import { Note } from "../model/note.Model.js";
import fs from "fs";
import path from "path";
import { BadRequestError } from "../errors/customErrors.js";
import { StatusCodes } from "http-status-codes";
import { StockHistory } from "../model/stockHistory.Model.js";

export const RegisterNote = async (req, res, next) => {
  try {
    const { noteType, pages, price, stock } = req.body;

    if (!noteType || !pages || !price || !stock) {
      throw new BadRequestError("❗Please fill all required fields");
    }

    const formattedType = noteType.toLowerCase();

    const existingTypeInDb = await Note.findOne({ noteType: formattedType });
    if (existingTypeInDb) {
      throw new BadRequestError(`${noteType} is already exists`);
    }
    const note = new Note({
      noteType: formattedType,
      pages,
      price,
      stock,
    });
    await note.save();
    await StockHistory.create({
      itemType: "Note",
      itemId: note._id,
      transactionType: "Purchased",
      quantity: stock,
      price: price,
    });
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "✅note register successfull",
      note,
    });
  } catch (error) {
    next(error);
  }
};
export const getNotesList = async (req, res, next) => {
  try {
    const notes = await Note.find({});
    res.status(StatusCodes.OK).json({
      success: true,
      notes,
    });
  } catch (error) {
    next(error);
  }
};
