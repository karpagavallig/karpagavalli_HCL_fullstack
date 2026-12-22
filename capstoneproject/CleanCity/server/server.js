
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// Import routes
const authRoutes = require("./routes/authRoutes");
const wasteReportRoutes = require("./routes/wasteReportRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Import overdue checker
const checkOverdueReports = require("./utils/overdueChecker");

const app = express();

// ======================================
// CORS CONFIGURATION FOR LOCAL + CLOUD
// ======================================

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

// ======================================
// MIDDLEWARE
// ======================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// ======================================
// WELCOME ROUTE
// ======================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to CleanCity Smart Waste Management API"
    });
});

// ======================================
// HEALTH CHECK
// ======================================

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CleanCity server is running",
        database:
            mongoose.connection.readyState === 1
                ? "Connected"
                : "Disconnected"
    });
});

// ======================================
// API ROUTES
// ======================================

app.use("/api/auth", authRoutes);

app.use("/api/reports", wasteReportRoutes);

app.use("/api/admin", adminRoutes);

// ======================================
// UNKNOWN ROUTE
// ======================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// ======================================
// GLOBAL ERROR HANDLER
// ======================================

app.use((err, req, res, next) => {
    console.error("Server error:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

// ======================================
// MONGODB + SERVER STARTUP
// ======================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing");
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected Successfully!");

        // Run overdue checker
        await checkOverdueReports();

        // Run overdue checker every 5 minutes
        setInterval(async () => {
            try {
                await checkOverdueReports();
            } catch (error) {
                console.error(
                    "Overdue checker error:",
                    error.message
                );
            }
        }, 5 * 60 * 1000);

        app.listen(PORT, "0.0.0.0", () => {
            console.log(
                `CleanCity server running on port ${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
