const mongoose = require("mongoose");
const Book = require("../models/Book");
const Issue = require("../models/Issue");

exports.issueBook = async (req, res, next) => {
  let reservedBookId;
  try {
    const { studentName, bookId } = req.body;
    if (!studentName || !bookId) {
      return res.status(400).json({ message: "Student name and book ID are required" });
    }
    if (!mongoose.isValidObjectId(bookId)) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const book = await Book.findOneAndUpdate(
      { _id: bookId, copies: { $gte: 1 } },
      { $inc: { copies: -1 } },
      { new: true }
    );
    if (!book) {
      const exists = await Book.exists({ _id: bookId });
      return res.status(exists ? 400 : 404).json({
        message: exists ? "No copies available" : "Book not found"
      });
    }

    reservedBookId = book._id;
    const issue = await Issue.create({ studentName, bookId: book._id });
    return res.status(201).json({ message: "Book issued successfully", issue });
  } catch (error) {
    if (reservedBookId) await Book.updateOne({ _id: reservedBookId }, { $inc: { copies: 1 } });
    next(error);
  }
};

exports.getIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find()
      .populate("bookId", "title author")
      .sort({ issueDate: -1 });
    return res.status(200).json({ count: issues.length, issues });
  } catch (error) {
    next(error);
  }
};

exports.returnBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid issue ID" });
    }

    const issue = await Issue.findOneAndUpdate(
      { _id: req.params.id, status: "Issued" },
      { $set: { status: "Returned" } },
      { new: true }
    );
    if (!issue) {
      const existing = await Issue.findById(req.params.id);
      return res.status(existing ? 400 : 404).json({
        message: existing ? "This book has already been returned" : "Issue record not found"
      });
    }

    const book = await Book.findByIdAndUpdate(
      issue.bookId,
      { $inc: { copies: 1 } },
      { new: true }
    );
    if (!book) {
      await Issue.updateOne({ _id: issue._id }, { $set: { status: "Issued" } });
      return res.status(404).json({ message: "Related book not found" });
    }
    return res.status(200).json({ message: "Book returned successfully", issue, book });
  } catch (error) {
    next(error);
  }
};
