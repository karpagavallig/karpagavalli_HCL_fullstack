
const WasteReport = require("../models/WasteReport");
const calculatePriority = require("../utils/priorityCalculator");

// ==========================================
// QUANTITY LEVEL HELPER
// ==========================================
const getQuantityLevel = (collectionSize) => {
    const quantityLevels = {
        Small: "Low",
        Medium: "Medium",
        Large: "High"
    };

    return quantityLevels[collectionSize] || "Low";
};

// ==========================================
// APPLY AUTOMATIC PRIORITY
// ==========================================
const applyCalculatedPriority = (report) => {
    const priority = calculatePriority(report);

    report.quantityLevel = priority.quantityLevel;
    report.priorityTier = priority.priorityTier;
    report.priorityLevel = priority.priorityLevel;
    report.priorityScore = priority.priorityScore;
    report.priorityReason = priority.priorityReason;

    return priority;
};

// ==========================================
// 1. GET ALL REPORTS
// ==========================================
const getAllReports = async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.wasteType) {
            filter.wasteType = req.query.wasteType;
        }

        const reports = await WasteReport.find(filter)
            .populate("reportedBy", "name fullName email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            reports
        });

    } catch (error) {
        console.error("Get all reports error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch reports",
            error: error.message
        });
    }
};

// ==========================================
// 2. UPDATE REPORT STATUS
// ==========================================
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Reported",
            "In Progress",
            "Collected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        report.status = status;

        if (status === "Collected") {
            report.isOverdue = false;
        }

        await report.save();

        res.status(200).json({
            success: true,
            message: "Report status updated successfully",
            report
        });

    } catch (error) {
        console.error("Update status error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update report status",
            error: error.message
        });
    }
};

// ==========================================
// 3. DELETE REPORT
// ==========================================
const deleteReport = async (req, res) => {
    try {
        const report = await WasteReport.findByIdAndDelete(
            req.params.id
        );

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Report deleted successfully"
        });

    } catch (error) {
        console.error("Delete report error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete report",
            error: error.message
        });
    }
};

// ==========================================
// 4. UPDATE WASTE QUANTITY
// ==========================================
const updateWasteQuantity = async (req, res) => {
    try {
        const { collectionSize } = req.body;

        const allowedSizes = [
            "Small",
            "Medium",
            "Large"
        ];

        if (!allowedSizes.includes(collectionSize)) {
            return res.status(400).json({
                success: false,
                message: "Collection size must be Small, Medium or Large"
            });
        }

        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        report.collectionSize = collectionSize;

        // Recalculate priority after quantity changes.
        applyCalculatedPriority(report);

        // Remove previous manual priority override.
        report.priorityOverridden = false;
        report.priorityOverrideReason = "";

        await report.save();

        res.status(200).json({
            success: true,
            message: "Waste quantity and priority updated successfully",
            report
        });

    } catch (error) {
        console.error("Update quantity error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update waste quantity",
            error: error.message
        });
    }
};

// ==========================================
// 5. MANUAL PRIORITY UPDATE
// ==========================================
const updateWastePriority = async (req, res) => {
    try {
        const {
            priorityTier,
            priorityOverrideReason,
            priorityReason
        } = req.body;

        const report = await WasteReport.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        const priorityMap = {
            P1: {
                level: "High",
                score: 100
            },
            P2: {
                level: "High",
                score: 70
            },
            P3: {
                level: "Medium",
                score: 40
            },
            P4: {
                level: "Low",
                score: 10
            }
        };

        if (!priorityMap[priorityTier]) {
            return res.status(400).json({
                success: false,
                message: "Priority must be P1, P2, P3 or P4"
            });
        }

        const reason =
            priorityOverrideReason || priorityReason;

        if (
            typeof reason !== "string" ||
            !reason.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Priority override reason is required"
            });
        }

        // Save the manually selected priority.
        report.priorityTier = priorityTier;
        report.priorityLevel = priorityMap[priorityTier].level;
        report.priorityScore = priorityMap[priorityTier].score;

        report.priorityReason = reason.trim();
        report.priorityOverrideReason = reason.trim();
        report.priorityOverridden = true;

        report.quantityLevel = getQuantityLevel(
            report.collectionSize
        );

        await report.save();

        res.status(200).json({
            success: true,
            message: "Priority updated successfully",
            report
        });

    } catch (error) {
        console.error("Priority update error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update waste priority",
            error: error.message
        });
    }
};

// ==========================================
// 6. RECALCULATE ALL PRIORITIES
// ==========================================
const recalculatePriorities = async (req, res) => {
    try {
        const reports = await WasteReport.find({});

        let updatedCount = 0;

        for (const report of reports) {

            // Apply the latest waste type and quantity rules.
            applyCalculatedPriority(report);

            // Clear old manual overrides.
            report.priorityOverridden = false;
            report.priorityOverrideReason = "";

            await report.save();

            updatedCount++;
        }

        res.status(200).json({
            success: true,
            message: "All report priorities recalculated successfully",
            totalReports: reports.length,
            updatedCount
        });

    } catch (error) {
        console.error("Priority recalculation error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to recalculate priorities",
            error: error.message
        });
    }
};

// ==========================================
// 7. ADMIN DASHBOARD ANALYTICS
// ==========================================
const getDashboardStats = async (req, res) => {
    try {
        const [
            totalReports,
            reportedCount,
            inProgressCount,
            collectedCount,
            highPriorityCount,
            overdueCount
        ] = await Promise.all([
            WasteReport.countDocuments(),

            WasteReport.countDocuments({
                status: "Reported"
            }),

            WasteReport.countDocuments({
                status: "In Progress"
            }),

            WasteReport.countDocuments({
                status: "Collected"
            }),

            WasteReport.countDocuments({
                priorityTier: "P1"
            }),

            WasteReport.countDocuments({
                isOverdue: true
            })
        ]);

        res.status(200).json({
            success: true,
            totalReports,
            reportedCount,
            inProgressCount,
            collectedCount,
            highPriorityCount,
            overdueCount
        });

    } catch (error) {
        console.error("Dashboard statistics error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics",
            error: error.message
        });
    }
};

// ==========================================
// EXPORT ALL CONTROLLER FUNCTIONS
// ==========================================
module.exports = {
    getAllReports,
    updateReportStatus,
    deleteReport,
    updateWasteQuantity,
    updateWastePriority,
    recalculatePriorities,
    getDashboardStats,

    // Compatibility aliases
    getAllWasteReports: getAllReports,
    updateStatus: updateReportStatus,
    deleteWasteReport: deleteReport,
    deleteAnyReport: deleteReport,
    getWasteAnalytics: getDashboardStats
};
