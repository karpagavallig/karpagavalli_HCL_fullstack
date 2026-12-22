
const WasteReport = require("../models/WasteReport");

// Get start date for the selected analytics period
const getStartDate = (period) => {
    const now = new Date();
    const startDate = new Date(now);

    if (period === "daily") {
        startDate.setHours(0, 0, 0, 0);
    } else if (period === "weekly") {
        startDate.setDate(now.getDate() - 6);
        startDate.setHours(0, 0, 0, 0);
    } else if (period === "monthly") {
        startDate.setDate(1);
        startDate.setHours(0, 0, 0, 0);
    } else {
        return null;
    }

    return startDate;
};

// Admin analytics
const getWasteAnalytics = async (req, res) => {
    try {
        const period = req.query.period || "monthly";

        if (!["daily", "weekly", "monthly", "all"].includes(period)) {
            return res.status(400).json({
                success: false,
                message: "Invalid period. Use daily, weekly, monthly or all."
            });
        }

        const startDate = getStartDate(period);

        const filter = {};

        if (startDate) {
            filter.createdAt = { $gte: startDate };
        }

        // Total waste quantities
        const totals = await WasteReport.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: null,
                    totalReportedKg: {
                        $sum: "$estimatedWeightKg"
                    },
                    totalCollectedKg: {
                        $sum: "$collectedWeightKg"
                    },
                    totalSegregatedKg: {
                        $sum: "$segregatedWeightKg"
                    },
                    totalReports: {
                        $sum: 1
                    }
                }
            }
        ]);

        // Reports grouped by waste category
        const categoryStats = await WasteReport.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: "$wasteType",
                    quantityKg: {
                        $sum: "$estimatedWeightKg"
                    },
                    reportCount: {
                        $sum: 1
                    }
                }
            },
            { $sort: { quantityKg: -1 } }
        ]);

        // Complaint status counts
        const statusStats = await WasteReport.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Priority counts
        const priorityStats = await WasteReport.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: "$priorityTier",
                    count: { $sum: 1 }
                }
            }
        ]);

        const totalsData = totals[0] || {
            totalReportedKg: 0,
            totalCollectedKg: 0,
            totalSegregatedKg: 0,
            totalReports: 0
        };

        const statusCounts = {
            reported: 0,
            inProgress: 0,
            collected: 0,
            overdue: 0
        };

        statusStats.forEach((item) => {
            if (item._id === "Reported") {
                statusCounts.reported = item.count;
            } else if (item._id === "In Progress") {
                statusCounts.inProgress = item.count;
            } else if (item._id === "Collected") {
                statusCounts.collected = item.count;
            }
        });

        statusCounts.overdue = await WasteReport.countDocuments({
            ...filter,
            isOverdue: true
        });

        const priorities = {
            P1: 0,
            P2: 0,
            P3: 0,
            P4: 0
        };

        priorityStats.forEach((item) => {
            if (item._id && priorities[item._id] !== undefined) {
                priorities[item._id] = item.count;
            }
        });

        return res.status(200).json({
            success: true,
            period,
            analytics: {
                totalReports: totalsData.totalReports,
                totalReportedKg: totalsData.totalReportedKg,
                totalCollectedKg: totalsData.totalCollectedKg,
                totalSegregatedKg: totalsData.totalSegregatedKg,
                statusCounts,
                priorities,
                categoryStats
            }
        });

    } catch (error) {
        console.error("Waste analytics error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load waste analytics."
        });
    }
};

module.exports = {
    getWasteAnalytics
};
