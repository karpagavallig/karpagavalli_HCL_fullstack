
const WasteReport = require("../models/WasteReport");

// Get all overdue complaints
const getOverdueReports = async (req, res) => {
    try {
        const reports = await WasteReport.find({
            isOverdue: true,
            status: { $ne: "Collected" }
        })
            .populate("reportedBy", "name email")
            .sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            message: "Overdue complaints fetched successfully",
            reports
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch overdue complaints",
            error: error.message
        });
    }
};

module.exports = {
    getOverdueReports
};
