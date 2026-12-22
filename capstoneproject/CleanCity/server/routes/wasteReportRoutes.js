
const express = require("express");
const router = express.Router();

const {
    createReport,
    getMyReports,
    updateReport,
    deleteReport
} = require("../controllers/wasteReportController");

const {
    verifyCollection
} = require("../controllers/verificationController");

const {
    protect
} = require("../middleware/authMiddleware");

// File upload middleware
const upload = require("../middleware/uploadMiddleware");

// Create a new garbage complaint with attachments
router.post(
    "/",
    protect,
    upload,
    createReport
);

// Get logged-in citizen's complaints
router.get("/my-reports", protect, getMyReports);

// Verify completed garbage collection
router.put("/:id/verify", protect, verifyCollection);

// Update a complaint
router.put("/:id", protect, updateReport);

// Delete a complaint
router.delete("/:id", protect, deleteReport);

module.exports = router;
