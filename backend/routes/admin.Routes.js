import express from "express";
import {
  FindAllStudents,
  FindSingleStudent,
  getCurrentUser,
  getStockHistory,
  getStockSummary,
  issueItem,
  updateAllStudentsStatus,
  purchaseStock,
  SearchSingleItem,
  DeleteStock,
  ReturnStock,
  MultipleIssue,
  DeleteStudents,
} from "../controller/admin.Controller.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(isAuthenticated);
router.get("/current-user", getCurrentUser);
router.get("/students-list", FindAllStudents);
router.post("/issue/:id", issueItem);
router.get("/student/:id", FindSingleStudent);
router.post("/purchase-stock", purchaseStock);
router.get("/stocks", getStockHistory);
router.get("/stocks/summary", getStockSummary);
router.get("/item/:itemname", SearchSingleItem);
router.put("/issue/status", updateAllStudentsStatus);
router.get("/return-stock/:id", ReturnStock);
router.delete("/stocks/delete", DeleteStock);
router.post('/multiple/issue',MultipleIssue)
router.delete('/students/delete',DeleteStudents)

export default router;
