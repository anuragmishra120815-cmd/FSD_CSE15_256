const express = require("express");
const router = express.Router();
const books = require("../controllers/bookController");

router.post("/", books.addBook);
router.get("/", books.getBooks);
router.get("/:id", books.getBook);
router.put("/:id", books.updateBook);
router.delete("/:id", books.deleteBook);

module.exports = router;
