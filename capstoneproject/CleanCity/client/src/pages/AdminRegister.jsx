
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AdminRegister.css";

function AdminRegister() {
    const navigate = useNavigate();
    const { adminRegister, loading } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        inviteCode: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (form.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (!form.inviteCode.trim()) {
            setError("Please enter the admin invitation code.");
            return;
        }

        try {
            await adminRegister({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
                inviteCode: form.inviteCode.trim()
            });

            setSuccess("Admin account created successfully!");

            setTimeout(() => {
                navigate("/admin-login");
            }, 1500);
        } catch (err) {
            setError(err.message || "Admin registration failed.");
        }
    };

    return (
        <div className="admin-register-page">
            <div className="admin-register-container">

                {/* LEFT PANEL */}
                <section className="admin-register-left">

                    <div className="admin-register-brand">
                        <div className="brand-icon">♻</div>
                        <span>CleanCity</span>
                    </div>

                    <div className="admin-left-content">
                        <span className="admin-overline">
                            ADMINISTRATION TEAM
                        </span>

                        <h1>
                            Lead the Change.
                            <br />
                            Keep Cities Clean.
                        </h1>

                        <p className="admin-left-description">
                            Take responsibility for creating cleaner,
                            healthier communities. Manage waste reports,
                            coordinate collections, and make a real
                            difference in your city.
                        </p>

                        <div className="admin-benefits">
                            <div className="admin-benefit-item">
                                <span className="benefit-check">✓</span>
                                <span>Manage citizen waste reports</span>
                            </div>

                            <div className="admin-benefit-item">
                                <span className="benefit-check">✓</span>
                                <span>Monitor collection activities</span>
                            </div>

                            <div className="admin-benefit-item">
                                <span className="benefit-check">✓</span>
                                <span>Track priorities and report status</span>
                            </div>

                            <div className="admin-benefit-item">
                                <span className="benefit-check">✓</span>
                                <span>Support a cleaner environment</span>
                            </div>
                        </div>
                    </div>

                    <div className="admin-left-footer">
                        © 2026 CleanCity. All rights reserved.
                    </div>
                </section>

                {/* RIGHT PANEL */}
                <section className="admin-register-right">
                    <div className="admin-form-wrapper">

                        <div className="admin-form-heading">
                            <span className="admin-form-tag">
                                ADMIN PORTAL
                            </span>

                            <span className="admin-get-started">
                                GET STARTED
                            </span>

                            <h2>Create Admin Account</h2>

                            <p>
                                Join us in managing a cleaner city.
                            </p>
                        </div>

                        {error && (
                            <div className="admin-alert admin-error">
                                <span>⚠</span>
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="admin-alert admin-success">
                                <span>✓</span>
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            {/* FULL NAME */}
                            <div className="admin-input-group">
                                <label htmlFor="admin-name">
                                    Full Name
                                </label>

                                <input
                                    id="admin-name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={form.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            {/* EMAIL */}
                            <div className="admin-input-group">
                                <label htmlFor="admin-email">
                                    Email Address
                                </label>

                                <input
                                    id="admin-email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    value={form.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            {/* PASSWORD */}
                            <div className="admin-input-group">
                                <label htmlFor="admin-password">
                                    Password
                                </label>

                                <input
                                    id="admin-password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Minimum 6 characters"
                                    value={form.password}
                                    onChange={handleChange}
                                    minLength="6"
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            {/* CONFIRM PASSWORD */}
                            <div className="admin-input-group">
                                <label htmlFor="admin-confirm-password">
                                    Confirm Password
                                </label>

                                <input
                                    id="admin-confirm-password"
                                    type={showPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Re-enter your password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            {/* INVITATION CODE */}
                            <div className="admin-input-group">
                                <label htmlFor="admin-invite">
                                    Admin Invitation Code
                                </label>

                                <input
                                    id="admin-invite"
                                    type="password"
                                    name="inviteCode"
                                    placeholder="Enter admin invitation code"
                                    value={form.inviteCode}
                                    onChange={handleChange}
                                    autoComplete="off"
                                    required
                                />

                                <small className="admin-input-hint">
                                    Enter the authorized code to create
                                    an administrator account.
                                </small>
                            </div>

                            {/* SHOW PASSWORD */}
                            <label className="admin-show-password">
                                <input
                                    type="checkbox"
                                    checked={showPassword}
                                    onChange={(e) =>
                                        setShowPassword(e.target.checked)
                                    }
                                />
                                <span>Show password</span>
                            </label>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                className="admin-submit-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Creating Account..."
                                    : "Create Admin Account"}
                                <span>→</span>
                            </button>
                        </form>

                        <div className="admin-signin-text">
                            Already have an admin account?{" "}
                            <Link to="/admin-login">
                                Sign In
                            </Link>
                        </div>

                        <Link to="/" className="admin-back-home">
                            ← Back to Home
                        </Link>

                        <div className="admin-security">
                            <span>🔒</span>
                            Your information is securely protected.
                        </div>

                    </div>
                </section>

            </div>
        </div>
    );
}

export default AdminRegister;
