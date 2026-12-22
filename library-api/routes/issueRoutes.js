const express = require("express");
const router = express.Router();
const issues = require("../controllers/issueController");

router.post("/", issues.issueBook);
router.get("/", issues.getIssues);
router.put("/:id/return", issues.returnBook);

module.exports = router;
