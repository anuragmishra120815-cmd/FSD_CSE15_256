const mongoose = require("mongoose");
const Book = require("../models/Book");

const isValidId = (id) => mongoose.isValidObjectId(id);

exports.addBook = async (req, res, next) => {
  try {
    const { title, author, copies } = req.body;
    if (!title || !author || copies === undefined || !Number.isInteger(Number(copies)) || Number(copies) < 0) {
      return res.status(400).json({ message: "Valid title, author and non-negative copies are required" });
    }
    const book = await Book.create({ title, author, copies: Number(copies) });
    return res.status(201).json({ message: "Book added successfully", book });
  } catch (error) {
    next(error);
  }
};

exports.getBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.status(200).json({ count: books.length, books });
  } catch (error) {
    next(error);
  }
};

exports.getBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ book });
  } catch (error) {
    next(error);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const updates = {};
    ["title", "author", "copies"].forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    if (updates.copies !== undefined && (!Number.isInteger(Number(updates.copies)) || Number(updates.copies) < 0)) {
      return res.status(400).json({ message: "Copies must be a non-negative integer" });
    }
    if (updates.copies !== undefined) updates.copies = Number(updates.copies);
    const book = await Book.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ message: "Invalid book ID" });
    const activeIssue = await require("../models/Issue").findOne({
      bookId: req.params.id,
      status: "Issued"
    });
    if (activeIssue) return res.status(400).json({ message: "Cannot delete a book with active issues" });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    next(error);
  }
};
