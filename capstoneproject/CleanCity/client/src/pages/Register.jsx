
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

function Register() {
    const navigate = useNavigate();
    const { register, loading } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (formData.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            const { name, email, password } = formData;

            await register({ name, email, password });

            setSuccess("Account created successfully! Redirecting to login...");

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (err) {
            setError(err.message || "Registration failed. Please try again.");
        }
    };

    return (
        <div className="register-page">

            <div className="register-left">
                <div className="register-brand">
                    <span>♻</span> CleanCity
                </div>

                <div className="register-hero">
                    <span className="register-tag">
                        JOIN THE CLEAN CITY MOVEMENT
                    </span>

                    <h1>
                        Make your city
                        <span> a better place.</span>
                    </h1>

                    <p>
                        Become part of a cleaner community.
                        Report waste, monitor collection and
                        contribute to a healthier environment.
                    </p>

                    <div className="register-benefits">
                        <div>✓ Report garbage easily</div>
                        <div>✓ Track complaint status</div>
                        <div>✓ Verify waste collection</div>
                    </div>
                </div>

                <p className="register-footer">
                    © 2026 CleanCity. All rights reserved.
                </p>
            </div>

            <div className="register-right">
                <div className="register-card">

                    <div className="register-mobile-brand">
                        ♻ CleanCity
                    </div>

                    <div className="register-heading">
                        <span>GET STARTED</span>
                        <h2>Create your account</h2>
                        <p>Join us in keeping our city clean.</p>
                    </div>

                    {error && (
                        <div className="register-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="register-success">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="register-email">Email Address</label>
                        <input
                            id="register-email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="register-password">Password</label>
                        <input
                            id="register-password"
                            name="password"
                            type="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />

                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Re-enter your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="register-button"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                            <span>→</span>
                        </button>

                    </form>

                    <div className="register-login-link">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </div>

                    <div className="register-security">
                        🔒 Your information is securely protected.
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Register;
