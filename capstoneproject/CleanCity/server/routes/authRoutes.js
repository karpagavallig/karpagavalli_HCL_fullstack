
const express = require("express");
const router = express.Router();

const {
    registerUser,
    registerAdmin,
    loginUser
} = require("../controllers/authController");

// Citizen registration
router.post("/register", registerUser);

// Admin registration with invitation code
router.post("/admin-register", registerAdmin);

// Login for both roles
router.post("/login", loginUser);

module.exports = router;
