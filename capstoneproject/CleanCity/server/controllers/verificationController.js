
const WasteReport = require("../models/WasteReport");

// Citizen verifies garbage collection
const verifyCollection = async (req, res) => {
    try {
        const { feedback } = req.body;
        const reportId = req.params.id;

        // Find the complaint belonging to the logged-in citizen
        const report = await WasteReport.findOne({
            _id: reportId,
            reportedBy: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found or you are not authorized to verify it."
            });
        }

        // Collection must be completed before verification
        if (report.status !== "Collected") {
            return res.status(400).json({
                success: false,
                message: "You can verify collection only after the complaint is marked as Collected."
            });
        }

        // Prevent repeated verification
        if (report.citizenVerified) {
            return res.status(400).json({
                success: false,
                message: "This complaint has already been verified."
            });
        }

        // Validate feedback
        if (feedback !== undefined && typeof feedback !== "string") {
            return res.status(400).json({
                success: false,
                message: "Feedback must be a string."
            });
        }

        const cleanFeedback = (feedback || "").trim();

        if (cleanFeedback.length > 500) {
            return res.status(400).json({
                success: false,
                message: "Feedback cannot exceed 500 characters."
            });
        }

        // Update verification details
        report.citizenVerified = true;
        report.citizenFeedback = cleanFeedback;
        report.verifiedAt = new Date();

        await report.save();

        return res.status(200).json({
            success: true,
            message: "Garbage collection verified successfully!",
            report: {
                trackingId: report.trackingId,
                status: report.status,
                citizenVerified: report.citizenVerified,
                citizenFeedback: report.citizenFeedback,
                verifiedAt: report.verifiedAt
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to verify garbage collection.",
            error: error.message
        });
    }
};

module.exports = {
    verifyCollection
};
