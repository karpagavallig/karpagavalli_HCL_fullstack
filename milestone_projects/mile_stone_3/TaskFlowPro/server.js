
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Server Health Check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to TaskFlow Pro API",
        version: "1.0.0",
        status: "Running",
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use("/api/tasks", require("./routes/taskRoutes"));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
});

// Global Error Handler
app.use(errorMiddleware);

// Start Server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log("----------------------------------");
            console.log(" TaskFlow Pro API Started");
            console.log(` Server: http://localhost:${PORT}`);
            console.log(` API: http://localhost:${PORT}/api/tasks`);
            console.log(" Database: Connected");
            console.log("----------------------------------");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
