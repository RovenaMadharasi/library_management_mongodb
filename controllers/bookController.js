import Book from "../models/Book.js";

export const addBook = async (req, res) => {
    try {
        const { title, author, category, totalCopies } = req.body || {};

        if (
            !title?.trim() ||
            !author?.trim() ||
            !category?.trim() ||
            !Number.isInteger(totalCopies) ||
            totalCopies <= 0
        ) {
            return res.status(400).json({
                message: "All book fields are required"
            });
        }

        const book = await Book.create({
            title: title.trim(),
            author: author.trim(),
            category: category.trim(),
            totalCopies,
            availableCopies: totalCopies
        });

        return res.status(201).json(book);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to add book"
        });
    }
};

export const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();

        return res.status(200).json(books);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve books"
        });
    }
};
