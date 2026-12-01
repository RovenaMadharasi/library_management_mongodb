import express from "express";
import { addBook, getAllBooks } from "../controllers/bookController.js";

const router = express.Router();

router.post("/", addBook);
router.get("/", getAllBooks);

export default router;