const express = require("express");
const {
  createAuthor,
  createBook,
  getBooksWithAuthor,
} = require("../controllers/controller");

const router = express.Router();

// Create Author
router.post("/author", createAuthor);

// Create Book
router.post("/book", createBook);

// Get All Books with Author Details
router.get("/", getBooksWithAuthor);

module.exports = router;
