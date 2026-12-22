
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const { login, loading } = useAuth();

    const isAdmin = location.pathname === "/admin-login";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = await login(
                email,
                password,
                isAdmin ? "admin" : "user"
            );

            if (data.user.role === "admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }

        } catch (err) {
            setError(
                err.message || "Login failed. Please try again."
            );
        }
    };

    return (
        <div className="login-page">

            {/* LEFT SIDE */}
            <div className="login-left">

                <div className="brand">
                    <span className="brand-icon">♻</span>
                    <span>CleanCity</span>
                </div>

                <div className="hero-content">

                    <span className="hero-tag">
                        {isAdmin
                            ? "ADMIN CONTROL CENTER"
                            : "CITIZEN PORTAL"}
                    </span>

                    <h1>
                        {isAdmin
                            ? "Manage your city."
                            : "Together, let's build"}

                        <span>
                            {isAdmin
                                ? " Create a cleaner future."
                                : " a cleaner city."}
                        </span>
                    </h1>

                    <p>
                        {isAdmin
                            ? "Monitor waste complaints, manage collection activities, and help maintain a cleaner community."
                            : "Report waste, track collection progress, and help create a cleaner and healthier community."}
                    </p>

                    <div className="hero-stat">
                        <div className="stat-icon">
                            {isAdmin ? "🛡️" : "🌱"}
                        </div>

                        <div>
                            <strong>
                                {isAdmin
                                    ? "Smart Administration"
                                    : "Clean Streets, Better Future"}
                            </strong>

                            <small>
                                Every action makes a difference.
                            </small>
                        </div>
                    </div>

                    <div className="login-illustration">
                        <img
                            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900"
                            alt="Waste recycling and environmental cleanliness"
                        />
                    </div>

                </div>

                <p className="left-footer">
                    © 2026 CleanCity. Smart Waste Management System.
                </p>

            </div>

            {/* RIGHT SIDE */}
            <div className="login-right">

                <div className="login-card">

                    <div className="mobile-brand">
                        <span>♻</span> CleanCity
                    </div>

                    <div className="login-heading">

                        <span className="welcome-tag">
                            {isAdmin
                                ? "ADMINISTRATOR ACCESS"
                                : "CITIZEN ACCESS"}
                        </span>

                        <h2>
                            {isAdmin
                                ? "Admin Sign In"
                                : "Citizen Sign In"}
                        </h2>

                        <p>
                            {isAdmin
                                ? "Sign in to manage waste collection activities."
                                : "Sign in to report and track waste complaints."}
                        </p>

                    </div>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="password-field">

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="show-password"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                            <span>→</span>
                        </button>

                    </form>

                    {/* CITIZEN SIGNUP */}
                    {!isAdmin && (
                        <div className="register-link">
                            Don't have an account?
                            <Link to="/register">
                                {" "}Create account
                            </Link>
                        </div>
                    )}

                    {/* ADMIN SIGNUP */}
                    {isAdmin && (
                        <div className="register-link">

                            <p>
                                Don't have an admin account?
                            </p>

                            <Link to="/admin-register">
                                Create Admin Account
                            </Link>

                            <div style={{ marginTop: "15px" }}>
                                <Link to="/">
                                    ← Back to homepage
                                </Link>
                            </div>

                        </div>
                    )}

                    <div className="secure-note">
                        🔒 Your account is protected with secure authentication.
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
