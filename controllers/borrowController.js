
import mongoose from "mongoose";
import Book from "../models/Book.js";
import Member from "../models/Member.js";
import BorrowRecord from "../models/BorrowRecord.js";

export const borrowBook = async (req, res) => {
    try {
        const { bookId } = req.params;
        const { memberId, borrowDate, returnDate } = req.body;

        if (
            !mongoose.isValidObjectId(bookId) ||
            !mongoose.isValidObjectId(memberId)
        ) {
            return res.status(400).json({
                message: "Invalid book ID or member ID"
            });
        }

        if (!borrowDate || !returnDate || returnDate <= borrowDate) {
            return res.status(400).json({
                message: "Valid borrow and return dates are required"
            });
        }

        const member = await Member.findById(memberId);
        const book = await Book.findById(bookId);

        if (!member) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.availableCopies <= 0) {
            return res.status(409).json({
                message: "No copies available"
            });
        }

        book.availableCopies--;
        await book.save();

        const record = await BorrowRecord.create({
            bookId,
            memberId,
            borrowDate,
            returnDate,
            status: "borrowed"
        });

        return res.status(201).json(record);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to borrow book"
        });
    }
};


export const returnBook = async (req, res) => {
    try {
        const { borrowId } = req.params;

        if (!mongoose.isValidObjectId(borrowId)) {
            return res.status(400).json({
                message: "Invalid borrow ID"
            });
        }

        const record = await BorrowRecord.findById(borrowId);

        if (!record) {
            return res.status(404).json({
                message: "Borrow record not found"
            });
        }

        if (record.status === "returned") {
            return res.status(409).json({
                message: "Book already returned"
            });
        }

        record.status = "returned";
        await record.save();

        const book = await Book.findById(record.bookId);

        if (!book) {
            return res.status(404).json({
                message: "Associated book not found"
            });
        }

        book.availableCopies++;
        await book.save();

        return res.status(200).json(record);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to return book"
        });
    }
};


export const getAllBorrowedBooks = async (req, res) => {
    try {
        const records = await BorrowRecord.find()
            .populate("bookId", "title")
            .populate("memberId", "name");

        const result = records.map((record) => ({
            borrowId: record._id,
            bookTitle: record.bookId?.title || "Unknown book",
            memberName: record.memberId?.name || "Unknown member",
            borrowDate: record.borrowDate,
            returnDate: record.returnDate,
            returnStatus: record.status
        }));

        return res.status(200).json(result);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve borrowing records"
        });
    }
};
