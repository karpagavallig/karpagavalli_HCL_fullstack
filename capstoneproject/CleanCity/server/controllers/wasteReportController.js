
const WasteReport = require("../models/WasteReport");
const calculatePriority = require("../utils/priorityCalculator");

// ==========================================
// GET USER ID
// ==========================================
const getUserId = (req) => {
    return req.user?._id || req.user?.id;
};

// ==========================================
// FORMAT ATTACHMENTS
// ==========================================
const getAttachments = (files = []) => {
    return files.map((file) => ({
        fileName: file.filename,
        originalName: file.originalname,
        filePath: `/uploads/reports/${file.filename}`,
        fileType: file.mimetype,
        fileSize: file.size
    }));
};

// ==========================================
// APPLY PRIORITY
// ==========================================
const applyPriority = (report) => {
    const result = calculatePriority(report);

    report.quantityLevel = result.quantityLevel;
    report.priorityTier = result.priorityTier;
    report.priorityLevel = result.priorityLevel;
    report.priorityScore = result.priorityScore;
    report.priorityReason = result.priorityReason;

    return report;
};

// ==========================================
// CREATE NEW WASTE REPORT
// ==========================================
const createReport = async (req, res) => {
    try {
        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const {
            area,
            landmark,
            description,
            wasteType,
            collectionSize,
            locationType,
            estimatedWeightKg
        } = req.body;

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required report details."
            });
        }

        if (description.trim().length < 10) {
            return res.status(400).json({
                success: false,
                message: "Description must contain at least 10 characters."
            });
        }

        const selectedSize = collectionSize || "Small";

        // Check duplicate active complaints
        const last24Hours = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        );

        const duplicateReport = await WasteReport.findOne({
            reportedBy: userId,
            area: area.trim(),
            wasteType,
            status: { $ne: "Collected" },
            createdAt: { $gte: last24Hours }
        });

        if (duplicateReport) {
            return res.status(409).json({
                success: false,
                message: "You have already submitted a similar active complaint for this area within 24 hours.",
                trackingId: duplicateReport.trackingId
            });
        }

        const report = new WasteReport({
            area: area.trim(),
            landmark: landmark.trim(),
            description: description.trim(),
            wasteType,
            collectionSize: selectedSize,
            locationType: locationType || "Residential Area",
            estimatedWeightKg: Number(estimatedWeightKg) || 0,
            attachments: getAttachments(req.files),
            reportedBy: userId
        });

        applyPriority(report);

        await report.save();

        return res.status(201).json({
            success: true,
            message: "Waste report submitted successfully.",
            trackingId: report.trackingId,
            report
        });

    } catch (error) {
        console.error("Create Report Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create waste report.",
            error: error.message
        });
    }
};

// ==========================================
// GET LOGGED-IN USER REPORTS
// ==========================================
const getMyReports = async (req, res) => {
    try {
        const userId = getUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const reports = await WasteReport.find({
            reportedBy: userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: reports.length,
            reports
        });

    } catch (error) {
        console.error("Get My Reports Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch your reports."
        });
    }
};

// ==========================================
// UPDATE EXISTING REPORT
// ==========================================
const updateReport = async (req, res) => {
    try {
        const userId = getUserId(req);
        const { id } = req.params;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const report = await WasteReport.findOne({
            _id: id,
            reportedBy: userId
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Waste report not found."
            });
        }

        if (report.status !== "Reported") {
            return res.status(400).json({
                success: false,
                message: "Only reports with Reported status can be edited."
            });
        }

        const {
            area,
            landmark,
            description,
            wasteType,
            collectionSize,
            locationType,
            estimatedWeightKg
        } = req.body;

        if (area !== undefined) {
            report.area = area.trim();
        }

        if (landmark !== undefined) {
            report.landmark = landmark.trim();
        }

        if (description !== undefined) {
            if (description.trim().length < 10) {
                return res.status(400).json({
                    success: false,
                    message: "Description must contain at least 10 characters."
                });
            }

            report.description = description.trim();
        }

        if (wasteType !== undefined) {
            report.wasteType = wasteType;
        }

        if (collectionSize !== undefined) {
            report.collectionSize = collectionSize;
        }

        if (locationType !== undefined) {
            report.locationType = locationType;
        }

        if (estimatedWeightKg !== undefined) {
            report.estimatedWeightKg =
                Number(estimatedWeightKg) || 0;
        }

        // Add newly uploaded attachments
        if (req.files && req.files.length > 0) {
            report.attachments.push(
                ...getAttachments(req.files)
            );
        }

        // Recalculate priority after editing
        report.priorityOverridden = false;
        report.priorityOverrideReason = "";

        applyPriority(report);

        await report.save();

        return res.status(200).json({
            success: true,
            message: "Waste report updated successfully.",
            report
        });

    } catch (error) {
        console.error("Update Report Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update waste report.",
            error: error.message
        });
    }
};

// ==========================================
// DELETE WASTE REPORT
// ==========================================
const deleteReport = async (req, res) => {
    try {
        const userId = getUserId(req);
        const { id } = req.params;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User authentication required."
            });
        }

        const report = await WasteReport.findOne({
            _id: id,
            reportedBy: userId
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Waste report not found."
            });
        }

        if (report.status !== "Reported") {
            return res.status(400).json({
                success: false,
                message: "Only reports with Reported status can be deleted."
            });
        }

        await WasteReport.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Waste report deleted successfully."
        });

    } catch (error) {
        console.error("Delete Report Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete waste report."
        });
    }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================
module.exports = {
    createReport,
    getMyReports,
    updateReport,
    deleteReport
};
