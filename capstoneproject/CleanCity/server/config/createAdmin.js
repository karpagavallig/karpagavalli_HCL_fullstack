
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;
        const adminName = process.env.ADMIN_NAME || "CleanCity Admin";

        if (!adminEmail || !adminPassword) {
            throw new Error("Admin email and password are missing in .env");
        }

        if (adminPassword.length < 8) {
            throw new Error("Admin password must contain at least 8 characters");
        }

        const existingAdmin = await User.findOne({
            email: adminEmail.toLowerCase().trim()
        });

        if (existingAdmin) {
            if (existingAdmin.role !== "admin") {
                existingAdmin.role = "admin";
                await existingAdmin.save();
            }

            console.log("Admin account already exists.");
        } else {
            await User.create({
                name: adminName,
                email: adminEmail,
                password: adminPassword,
                role: "admin"
            });

            console.log("Admin account created successfully!");
        }

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
        console.log("MongoDB connection closed.");
    }
};

createAdmin();
