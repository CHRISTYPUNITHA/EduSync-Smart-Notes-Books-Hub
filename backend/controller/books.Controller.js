import { Book } from "../model/book.Model.js";
import { BadRequestError } from "../errors/customErrors.js";
import { StatusCodes } from "http-status-codes";
import { StockHistory } from "../model/stockHistory.Model.js";

export const RegisterBook = async (req, res, next) => {
  try {
    const { isbn, title, author, published, publisher, price, stock } =
      req.body;

    if (
      !isbn ||
      !title ||
      !author ||
      !published ||
      !publisher ||
      !price ||
      !stock
    ) {
      throw new BadRequestError("❗Please fill all required fields");
    }

    const formattedTitle = title.toLowerCase();

    const existingTitleInDb = await Book.findOne({ title: formattedTitle });
    if (existingTitleInDb) {
      throw new BadRequestError(`${title} already exists`);
    }

    const book = new Book({
      isbn,
      title: formattedTitle,
      author,
      published,
      publisher,
      price,
      stock,
    });

    await book.save();

    await StockHistory.create({
      itemType: "Book",
      itemId: book._id,
      transactionType: "Purchased",
      quantity: stock,
      price: price,
    });
    console.log("Creating stock history for book:", book._id);

    res.status(StatusCodes.OK).json({
      success: true,
      message: "✅ Book registered successfully",
      book,
    });
  } catch (error) {
    next(error);
  }
};

export const getBookList = async (req, res, next) => {
  try {
    const books = await Book.find({});
    res.status(StatusCodes.OK).json({
      success: true,
      books,
    });
  } catch (error) {
    next(error);
  }
};
