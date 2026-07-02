import { Book } from "../model/book.Model.js";
import { Note } from "../model/note.Model.js";
import { Student } from "../model/student.Model.js";
import StatusCodes from "http-status-codes";
import { Issue } from "../model/bookIssue.Model.js";
import { StockHistory } from "../model/stockHistory.Model.js";
import { Admin } from "../model/admin.Model.js";
import { BadRequestError } from "../errors/customErrors.js";
import mongoose from "mongoose";

export const getCurrentUser = async (req, res, next) => {
  try {
    if (!req.user || !req.user.userID) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ success: false, message: "Unauthorized access" });
    }
    const user = await Admin.findOne({ _id: req.user.userID });
    if (!user) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ success: false, message: "User not found" });
    }
    const userWithoutpassword = user.toJSON();
    res
      .status(StatusCodes.OK)
      .json({ success: true, user: userWithoutpassword });
  } catch (error) {
    next(error);
  }
};

export const FindAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find({});

    if (!students || students.length === 0) {
      return res.status(404).json({ message: "No students found" });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      students,
    });
  } catch (error) {
    next(error);
  }
};

export const issueItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { bookIssue, noteIssue } = req.body;
    const student = await Student.findById(id);
    if (!student) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Student not found",
      });
    }

    const issuedItems = [];

    const issueStock = async (type, queryField, issueData) => {
      const { title, noteType, price, quantity, issueDate } = issueData;
      const formatQuantity = Number(quantity);
      const formatPrice = Number(price);

      if (
        !formatQuantity ||
        formatQuantity <= 0 ||
        isNaN(formatPrice) ||
        !issueDate
      ) {
        throw new BadRequestError(`All fields are required for ${type}`);
      }

      const item = await (type === "Book" ? Book : Note).findOne({
        [queryField]: type === "Book" ? title : noteType,
      });

      if (!item || item.stock < formatQuantity) {
        return res.status(StatusCodes.BAD_REQUEST).json({
          success: false,
          message: `Insufficient stock for ${type}: ${title || noteType}`,
        });
      }
      item.stock -= formatQuantity;
      item.issuedStocks += formatQuantity;
      await item.save();

      await StockHistory.create({
        itemType: type,
        itemId: item._id,
        transactionType: "Issued",
        quantity: formatQuantity,
      });

      const issueRecord = new Issue({
        student: student._id,
        book: type === "Book" ? item._id : null,
        note: type === "Note" ? item._id : null,
        title: type === "Book" ? title : null,
        noteType: type === "Note" ? noteType : null,
        quantity: formatQuantity,
        price: formatPrice * formatQuantity,
        issueDate,
        dueDate: null,
        status: "Issued",
      });

      await issueRecord.save();
      issuedItems.push(issueRecord);
    };

    if (bookIssue) await issueStock("Book", "title", bookIssue);

    if (noteIssue) await issueStock("Note", "noteType", noteIssue);

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Items issued successfully",
      issuedItems,
    });
  } catch (error) {
    next(error);
  }
};

export const purchaseStock = async (req, res, next) => {
  try {
    const { itemId, itemType, stock, price, issuedStocks } = req.body;

    const stockNumber = parseFloat(stock);
    const priceNumber = parseFloat(price);
    const issued = parseFloat(issuedStocks);

    if (
      isNaN(stockNumber) ||
      stockNumber <= 0 ||
      isNaN(priceNumber) ||
      priceNumber < 0 ||
      isNaN(issued) ||
      issued < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock, price, or issuedStocks values",
      });
    }

    const model =
      itemType === "Book" ? Book : itemType === "Note" ? Note : null;
    if (!model) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid item type" });
    }

    const existingItem = await model.findById(itemId);
    if (!existingItem) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    const previousStock = existingItem.stock || 0;
    const currentPurchaseStock = stockNumber + previousStock;

    if (currentPurchaseStock <= 0) {
      return res.status(400).json({
        success: false,
        message: "No additional stock purchased",
      });
    }

    const updatedItem = await model.findByIdAndUpdate(
      itemId,
      {
        $set: {
          stock: currentPurchaseStock,
          price: priceNumber,
          issuedStocks: issued,
        },
      },
      { new: true }
    );

    await StockHistory.create({
      itemType,
      itemId,
      transactionType: "Purchased",
      quantity: stockNumber,
      price: priceNumber,
      issuedStocks: issued,
    });

    res.status(200).json({
      success: true,
      message: `${itemType} stock updated successfully`,
      item: updatedItem,
    });
  } catch (error) {
    next(error);
  }
};

export const getStockHistory = async (req, res, next) => {
  try {
    const { period, item } = req.query;

    let startDate;
    const endDate = new Date();

    switch (period) {
      case "weekly":
        startDate = new Date();
        startDate.setDate(endDate.getDate() - 7);
        break;
      case "monthly":
        startDate = new Date();
        startDate.setMonth(endDate.getMonth() - 1);
        break;
      case "yearly":
        startDate = new Date();
        startDate.setFullYear(endDate.getFullYear() - 1);
        break;
      default:
        return res.status(StatusCodes.BAD_REQUEST).json({
          success: false,
          message: "Invalid period. Use 'weekly', 'monthly', or 'yearly'.",
        });
    }

    let history = [];

    if (item === "History") {
      const rawHistory = await StockHistory.find({
        updatedAt: { $gte: startDate, $lte: endDate },
      });
      history = await Promise.all(
        rawHistory.map(async (record) => {
          let itemDetails = null;

          if (record.itemType === "Book") {
            itemDetails = await Book.findById(record.itemId).select(
              "title isbn price"
            );
          } else if (record.itemType === "Note") {
            itemDetails = await Note.findById(record.itemId).select(
              "noteType price"
            );
          }

          return {
            ...record.toObject(),
            itemDetails,
          };
        })
      );
    } else if (item === "Book") {
      history = await Book.find({
        updatedAt: { $gte: startDate, $lte: endDate },
      }).select("isbn title price stock issuedStocks updatedAt");
    } else if (item === "Note") {
      history = await Note.find({
        updatedAt: { $gte: startDate, $lte: endDate },
      }).select("noteType price stock issuedStocks updatedAt");
    }
    res.status(StatusCodes.OK).json({ success: true, period, history });
  } catch (error) {
    next(error);
  }
};

export const FindSingleStudent = async (req, res, next) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "Student not found",
      });
    }
    const issuedItems = await Issue.find({ student: id })
      .populate("book", "title author price")
      .populate("note", "noteType price")
      .populate("issueDate");

    const issuedBooks = issuedItems.filter((item) => item.book).length;
    const issuedNotes = issuedItems.filter((item) => item.note).length;

    res.status(StatusCodes.OK).json({
      success: true,
      student,
      issuedBooks,
      issuedNotes,
      issuedItems,
    });
  } catch (error) {
    next(error);
  }
};

export const getStockSummary = async (req, res, next) => {
  try {
    const bookStock = await Book.aggregate([
      {
        $group: {
          _id: "$_id",
          isbn: { $first: "$isbn" },
          title: { $first: "$title" },
          totalStock: { $sum: "$stock" },
          issuedStocks: { $first: "$issuedStocks" },
          price: { $first: "$price" },
          date: { $first: "$updatedAt" },
        },
      },
    ]);

    const noteStock = await Note.aggregate([
      {
        $group: {
          _id: "$_id",
          title: { $first: "$noteType" },
          totalStock: { $sum: "$stock" },
          issuedStocks: { $first: "$issuedStocks" },
          price: { $first: "$price" },
          date: { $first: "$updatedAt" },
        },
      },
    ]);

    let history = [];

    if (bookStock) {
      const bookHistory = await StockHistory.find({
        itemId: {
          $in: Array.isArray(bookStock)
            ? bookStock.map((item) => item._id)
            : [bookStock?._id],
        },
      });
      history = [...history, ...bookHistory];
    }

    if (noteStock) {
      const noteHistory = await StockHistory.find({
        itemId: {
          $in: Array.isArray(noteStock)
            ? noteStock.map((item) => item._id)
            : [noteStock?._id],
        },
      });
      history = [...history, ...noteHistory];
    }

    res.status(200).json({
      success: true,
      bookStock,
      noteStock,
      history,
    });
  } catch (error) {
    next(error);
  }
};

export const SearchSingleItem = async (req, res, next) => {
  try {
    const { itemname } = req.params;

    if (!itemname) {
      return res.status(400).json({ message: "Item name is required" });
    }
    const foundItem =
      (await Book.findOne({
        $or: [{ title: itemname }],
      })) ||
      (await Note.findOne({
        $or: [{ noteType: itemname }],
      }));

    if (foundItem) {
      return res.status(200).json(foundItem);
    } else {
      return res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    next(error);
  }
};

export const updateAllStudentsStatus = async (req, res, next) => {
  try {
    const students = await Student.find({});
    if (!students.length) {
      return res.status(404).json({
        success: false,
        message: "No students found",
      });
    }

    const issuedItems = await Issue.find({
      student: { $in: students.map((s) => s._id) },
    });

    const issuedMap = new Map();
    for (const item of issuedItems) {
      if (!issuedMap.has(item.student.toString())) {
        issuedMap.set(item.student.toString(), []);
      }
      issuedMap.get(item.student.toString()).push(item);
    }

    const bulkUpdates = [];
    const updatedStudents = [];

    for (const student of students) {
      const studentIssuedItems = issuedMap.get(student._id.toString()) || [];

      const overDue = studentIssuedItems.reduce(
        (sum, item) => sum + (item?.price || 0),
        0
      );

      let status =
        overDue >= student.fees
          ? "Overdue"
          : studentIssuedItems.length > 0
          ? "Issued"
          : "Ready to Issue";

      bulkUpdates.push({
        updateOne: {
          filter: { _id: student._id },
          update: { $set: { status } },
        },
      });

      updatedStudents.push({
        studentId: student._id,
        name: student.name,
        status,
        issuedItems: studentIssuedItems,
        overDue,
      });
    }

    if (bulkUpdates.length > 0) {
      await Student.bulkWrite(bulkUpdates);
    }
    res.status(200).json({
      success: true,
      message: "All student statuses updated successfully",
      updatedStudents,
    });
  } catch (error) {
    console.error("Error updating student status:", error);
    next(error);
  }
};

export const DeleteStock = async (req, res, next) => {
  try {
    const { id, itemType } = req.body;

    let item;
    if (itemType == "Book") {
      item = await Book.findByIdAndDelete({ _id: id });
    } else if (itemType == "Note") {
      item = await Note.findByIdAndDelete({ _id: id });
    }
    res.status(StatusCodes.OK).json({
      success: true,
      item,
    });
  } catch (error) {
    next(error);
  }
};

export const ReturnStock = async (req, res, next) => {
  try {
    const { id } = req.params;

    const issuedItem = await Issue.findOne({
      $or: [{ book: id }, { note: id }],
    });

    if (!issuedItem) {
      return res.status(404).json({
        success: false,
        message: "Issued item not found",
      });
    }

    const returnQuantity = issuedItem.quantity;
    let updatedStock, itemType, itemId;

    if (issuedItem.book) {
      updatedStock = await Book.findByIdAndUpdate(
        issuedItem.book,
        { $inc: { stock: returnQuantity, issuedStocks: -returnQuantity } },
        { new: true }
      );
      itemType = "Book";
      itemId = issuedItem.book;
    } else if (issuedItem.note) {
      updatedStock = await Note.findByIdAndUpdate(
        issuedItem.note,
        { $inc: { stock: returnQuantity, issuedStocks: -returnQuantity } },
        { new: true }
      );
      itemType = "Note";
      itemId = issuedItem.note;
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid item type",
      });
    }

    await Issue.findOneAndDelete({
      $or: [{ book: id }, { note: id }],
    });

    await StockHistory.findOneAndUpdate(
      { itemId, transactionType: "Issued" },
      { $set: { transactionType: "Returned" } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: `${itemType} returned successfully and stock updated`,
      updatedStock,
    });
  } catch (error) {
    next(error);
  }
};

export const MultipleIssue = async (req, res, next) => {
  try {
    const { studentIds, bookIssue, noteIssue } = req.body;

    const students = await Student.find({ _id: { $in: studentIds } });

    if (!students.length) {
      throw new BadRequestError("No valid students found");
    }

    let issuedItems = [];

    if (bookIssue) {
      const { title, price, quantity, issueDate } = bookIssue;
      const book = await Book.findOne({ title });
      const formatQuantity = Number(quantity);
      const formatPrice = Number(price);
      if (!book || book.stock < students.length * formatQuantity) {
        throw new BadRequestError(`Insufficient stock for book: ${title}`);
      }

      book.stock -= students.length * formatQuantity;
      book.issuedStocks += students.length * formatQuantity;
      await book.save();

      const bookIssues = students.map((student) => ({
        student: student._id,
        book: book._id,
        note: null,
        title,
        quantity: formatQuantity,
        price: formatPrice * formatQuantity,
        issueDate,
        dueDate: null,
        status: "Issued",
      }));
      issuedItems.push(...bookIssues);
      await Issue.insertMany(bookIssues);

      await StockHistory.create({
        itemType: "Book",
        itemId: book._id,
        transactionType: "Issued",
        quantity: students.length * formatQuantity,
      });
    }

    if (noteIssue) {
      const { noteType, price, quantity, issueDate } = noteIssue;
      const note = await Note.findOne({ noteType });
      const formatQuantity = Number(quantity);
      const formatPrice = Number(price);
      if (!note || note.stock < students.length * formatQuantity) {
        throw new BadRequestError(`Insufficient stock for note: ${noteType}`);
      }

      note.stock -= students.length * formatQuantity;
      note.issuedStocks += students.length * formatQuantity;
      await note.save();

      const noteIssues = students.map((student) => ({
        student: student._id,
        book: null,
        note: note._id,
        noteType,
        quantity: formatQuantity,
        price: formatPrice * formatQuantity,
        issueDate,
        dueDate: null,
        status: "Issued",
      }));
      issuedItems.push(...noteIssues);
      await Issue.insertMany(noteIssues);

      await StockHistory.create({
        itemType: "Note",
        itemId: note._id,
        transactionType: "Issued",
        quantity: students.length * formatQuantity,
      });
    }

    res.status(200).json({
      success: true,
      message: `Books/Notes issued to ${students.length} students`,
      issuedItems,
    });
  } catch (error) {
    next(error);
  }
};
export const DeleteStudents = async (req, res, next) => {
  try {
    let { ids } = req.body;

    if (!Array.isArray(ids)) {
      ids = [ids];
    }
    const validIds = ids.filter((id) => mongoose.Types.ObjectId.isValid(id));

    if (!validIds.length) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "No valid student IDs provided.",
      });
    }

    const existingStudents = await Student.find({ _id: { $in: validIds } });

    if (!existingStudents.length) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No students found with the given IDs.",
      });
    }

    await Student.deleteMany({ _id: { $in: validIds } });

    res.status(StatusCodes.OK).json({
      success: true,
      message: `${existingStudents.length} student(s) deleted successfully.`,
    });
  } catch (error) {
    next(error);
  }
};
