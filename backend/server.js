import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import cors from "cors";
import errorHandlerMiddleware from "./middleware/errorHandlerMiddleware.js";
import cookieParser from "cookie-parser";
dotenv.config();

// Routes
import authRoutes from "./routes/auth.Routes.js";
import adminRoutes from "./routes/admin.Routes.js";
import fileRoutes from "./routes/file.Routes.js";
import bookRoutes from "./routes/books.Routes.js";
import noteRoutes from "./routes/note.Routes.js";

import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

connectDB();

app.use(express.static(path.join(__dirname, "./public")));

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const allowedOrigin = process.env.CLIENT_URL || "http://localhost:5173";
app.use(
  cors({
    origin: allowedOrigin,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1", fileRoutes);
app.use("/api/v1/admin", bookRoutes);
app.use("/api/v1/admin", noteRoutes);

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./public", "index.html"));
});

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandlerMiddleware);

const startServer = async () => {
  try {
    const port = process.env.PORT || 8080;
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("❌ Error starting server:", error);
    process.exit(1);
  }
};

startServer();
