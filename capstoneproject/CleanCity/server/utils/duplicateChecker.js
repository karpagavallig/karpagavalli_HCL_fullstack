
const WasteReport = require("../models/WasteReport");

const checkDuplicateReport = async (area, landmark, wasteType) => {
    // Check complaints submitted within the last 24 hours
    const last24Hours = new Date(
        Date.now() - 24 * 60 * 60 * 1000
    );

    // Escape special characters before using values in regular expressions
    const escapeRegex = (value) =>
        value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const duplicate = await WasteReport.findOne({
        area: {
            $regex: `^${escapeRegex(area.trim())}$`,
            $options: "i"
        },
        landmark: {
            $regex: `^${escapeRegex(landmark.trim())}$`,
            $options: "i"
        },
        wasteType,
        status: { $ne: "Collected" },
        createdAt: { $gte: last24Hours }
    });

    return duplicate;
};

module.exports = checkDuplicateReport;
