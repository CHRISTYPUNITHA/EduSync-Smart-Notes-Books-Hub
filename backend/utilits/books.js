import fs from "fs";
import path from "path";

const BOOKS_FILE_PATH = path.resolve("books.json");

let BOOKS = [];


const checkAndCreateFileIfNeeded = () => {
  if (!fs.existsSync(BOOKS_FILE_PATH)) {
    fs.writeFileSync(BOOKS_FILE_PATH, JSON.stringify([]));
    console.log("Created new books.json file.");
  }
};


const readBooks = () => {
  try {
    checkAndCreateFileIfNeeded();
    const data = fs.readFileSync(BOOKS_FILE_PATH, "utf-8");
    BOOKS = JSON.parse(data);
    console.log("Books Read from file: ", BOOKS);
  } catch (err) {
    console.error("Error reading BOOKS file:", err);
    throw new Error("Failed to read books data");
  }
};


const updateBooksFile = () => {
  try {
    console.log("Updating Books File with new array: ", BOOKS);
    fs.writeFileSync(BOOKS_FILE_PATH, JSON.stringify(BOOKS, null, 2));
    console.log("Books file updated successfully.");
  } catch (err) {
    console.error("Error writing to BOOKS file:", err);
    throw new Error("Failed to update books data");
  }
};


const addBookTitle = (formattedTitle) => {
  console.log(
    `Checking if title exists (case insensitive): "${formattedTitle}"`
  );

  const exists = BOOKS.some(
    (book) => book.toLowerCase() === formattedTitle.toLowerCase()
  );

  if (!exists) {
    console.log(`Adding title: "${formattedTitle}"`);
    BOOKS.push(formattedTitle); // Add new title to the array
    updateBooksFile();
  } else {
    console.log(`Title "${formattedTitle}" already exists.`);
  }
};

export { readBooks, addBookTitle };
