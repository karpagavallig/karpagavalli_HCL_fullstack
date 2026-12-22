
const WasteReport = require("../models/WasteReport");

const checkOverdueReports = async () => {
    try {
        const overdueHours = 24;

        const deadline = new Date(
            Date.now() - overdueHours * 60 * 60 * 1000
        );

        const result = await WasteReport.updateMany(
            {
                status: { $ne: "Collected" },
                createdAt: { $lte: deadline },
                isOverdue: false
            },
            {
                $set: {
                    isOverdue: true
                }
            }
        );

        console.log(
            `Overdue checker completed. Updated reports: ${result.modifiedCount}`
        );

        return result;
    } catch (error) {
        console.error("Overdue detection failed:", error.message);
        throw error;
    }
};

module.exports = checkOverdueReports;
