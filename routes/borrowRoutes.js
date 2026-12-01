
import express from "express";
import {
    borrowBook,
    returnBook,
    getAllBorrowedBooks
} from "../controllers/borrowController.js";

const router = express.Router();

router.post("/:bookId", borrowBook);
router.put("/:borrowId/return", returnBook);
router.get("/", getAllBorrowedBooks);

export default router;
