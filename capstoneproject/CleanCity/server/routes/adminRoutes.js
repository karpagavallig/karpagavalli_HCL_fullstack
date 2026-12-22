
const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Verify required functions
const requiredFunctions = [
    "getAllReports",
    "updateReportStatus",
    "deleteReport",
    "updateWasteQuantity",
    "updateWastePriority",
    "recalculatePriorities",
    "getDashboardStats"
];

for (const functionName of requiredFunctions) {
    if (typeof adminController[functionName] !== "function") {
        throw new Error(
            `Admin controller function missing: ${functionName}`
        );
    }
}

if (typeof protect !== "function" || typeof adminOnly !== "function") {
    throw new Error("Admin authentication middleware is missing.");
}

// Protect all admin routes
router.use(protect);
router.use(adminOnly);

// Dashboard analytics
router.get("/dashboard-stats", adminController.getDashboardStats);

// View all reports
router.get("/reports", adminController.getAllReports);

// Update report status
router.put("/reports/:id/status", adminController.updateReportStatus);

// Delete report
router.delete("/reports/:id", adminController.deleteReport);

// Update waste quantities
router.put("/reports/:id/quantity", adminController.updateWasteQuantity);

// Change priority manually
router.put("/reports/:id/priority", adminController.updateWastePriority);

// Recalculate automatic priorities
router.put(
    "/recalculate-priorities",
    adminController.recalculatePriorities
);

module.exports = router;
