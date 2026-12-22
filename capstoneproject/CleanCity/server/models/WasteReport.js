
const mongoose = require("mongoose");

// ==========================================
// ATTACHMENT SCHEMA
// ==========================================
const attachmentSchema = new mongoose.Schema(
    {
        fileName: {
            type: String,
            required: true
        },
        originalName: {
            type: String,
            required: true
        },
        filePath: {
            type: String,
            required: true
        },
        fileType: {
            type: String,
            required: true
        },
        fileSize: {
            type: Number,
            default: 0
        }
    },
    { _id: true }
);

// ==========================================
// WASTE REPORT SCHEMA
// ==========================================
const wasteReportSchema = new mongoose.Schema(
    {
        trackingId: {
            type: String,
            unique: true
        },

        area: {
            type: String,
            required: true,
            trim: true
        },

        landmark: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            minlength: 10,
            trim: true
        },

        // Waste category
        wasteType: {
            type: String,
            enum: [
                "Household",
                "Plastic",
                "Construction",
                "Other",
                "Wet",
                "Dry",
                "Sanitary",
                "Special Care",
                "Biomedical",
                "Hazardous",
                "E-Waste",
                "Medicine",
                "Medical"
            ],
            required: true
        },

        // Actual collection quantity
        collectionSize: {
            type: String,
            enum: ["Small", "Medium", "Large"],
            default: "Medium"
        },

        // NEW: Quantity level
        quantityLevel: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        // Uploaded photos and documents
        attachments: {
            type: [attachmentSchema],
            default: []
        },

        locationType: {
            type: String,
            enum: [
                "Residential Area",
                "Roadside",
                "Market",
                "Park",
                "Hospital",
                "Railway Station",
                "Bus Stand",
                "School",
                "Public Place",
                "Other"
            ],
            default: "Residential Area"
        },

        estimatedWeightKg: {
            type: Number,
            default: 0,
            min: 0
        },

        collectedWeightKg: {
            type: Number,
            default: 0,
            min: 0
        },

        segregatedWeightKg: {
            type: Number,
            default: 0,
            min: 0
        },

        status: {
            type: String,
            enum: ["Reported", "In Progress", "Collected"],
            default: "Reported"
        },

        // Priority score
        priorityScore: {
            type: Number,
            default: 0
        },

        // Priority level
        priorityLevel: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Low"
        },

        // Priority tier
        priorityTier: {
            type: String,
            enum: ["P1", "P2", "P3", "P4"],
            default: "P4"
        },

        priorityReason: {
            type: String,
            default: ""
        },

        priorityOverridden: {
            type: Boolean,
            default: false
        },

        priorityOverrideReason: {
            type: String,
            default: ""
        },

        isOverdue: {
            type: Boolean,
            default: false
        },

        citizenVerified: {
            type: Boolean,
            default: false
        },

        citizenFeedback: {
            type: String,
            trim: true,
            default: "",
            maxlength: 500
        },

        verifiedAt: {
            type: Date,
            default: null
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// ==========================================
// AUTOMATIC TRACKING ID
// ==========================================
wasteReportSchema.pre("validate", function () {
    if (!this.trackingId) {
        this.trackingId =
            "CC-" +
            Date.now() +
            "-" +
            Math.floor(1000 + Math.random() * 9000);
    }
});

// ==========================================
// EXPORT MODEL
// ==========================================
const WasteReport =
    mongoose.models.WasteReport ||
    mongoose.model("WasteReport", wasteReportSchema);

module.exports = WasteReport;
