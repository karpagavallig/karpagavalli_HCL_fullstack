
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import apiRequest from "../services/api";
import "./CitizenDashboard.css";

const tips = [
    {
        icon: "🌱",
        title: "Separate wet and dry waste",
        description: "Keep food waste separate from plastic, paper and other recyclable materials."
    },
    {
        icon: "♻️",
        title: "Give plastic a second life",
        description: "Clean and separate recyclable plastic before sending it for recycling."
    },
    {
        icon: "🌍",
        title: "Keep your surroundings clean",
        description: "Report overflowing garbage bins and illegal dumping in your neighbourhood."
    },
    {
        icon: "🍃",
        title: "Compost your kitchen waste",
        description: "Turn vegetable peels and other suitable organic waste into useful compost."
    }
];

function CitizenDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [tipIndex, setTipIndex] = useState(0);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await apiRequest("/reports/my-reports");
                setReports(data.reports || []);
            } catch (err) {
                setError(err.message || "Unable to load your reports.");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const totalReports = reports.length;

    const pendingReports = reports.filter(
        (report) => report.status === "Reported"
    ).length;

    const progressReports = reports.filter(
        (report) => report.status === "In Progress"
    ).length;

    const collectedReports = reports.filter(
        (report) => report.status === "Collected"
    ).length;

    // Points are calculated from existing citizen-verified reports.
    const verifiedReports = reports.filter(
        (report) =>
            report.status === "Collected" &&
            report.citizenVerified === true
    ).length;

    const ecoPoints = verifiedReports * 10;

    const currentTip = tips[tipIndex];

    // Build a six-month activity chart from existing report dates.
    const monthlyActivity = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - (5 - index));

        const month = date.getMonth();
        const year = date.getFullYear();

        const count = reports.filter((report) => {
            if (!report.createdAt) return false;

            const reportDate = new Date(report.createdAt);

            return (
                reportDate.getMonth() === month &&
                reportDate.getFullYear() === year
            );
        }).length;

        return {
            label: date.toLocaleDateString("en-IN", { month: "short" }),
            count
        };
    });

    const maxActivity = Math.max(
        ...monthlyActivity.map((item) => item.count),
        1
    );

    const userInitial = user?.name?.charAt(0).toUpperCase() || "U";

    return (
        <div className="citizen-dashboard">

            {/* SIDEBAR */}
            <aside className="citizen-sidebar">

                <Link to="/dashboard" className="citizen-brand">
                    <span className="brand-icon">♻</span>
                    <div>
                        <h2>CleanCity</h2>
                        <p>SMART WASTE MANAGEMENT</p>
                    </div>
                </Link>

                <div className="sidebar-section-label">
                    MAIN MENU
                </div>

                <nav className="citizen-nav">
                    <Link to="/dashboard" className="active">
                        <span>⌂</span>
                        Dashboard
                    </Link>

                    <Link to="/report-garbage">
                        <span>＋</span>
                        Report Garbage
                    </Link>

                    <Link to="/my-reports">
                        <span>▤</span>
                        My Reports
                    </Link>
                </nav>

                <div className="sidebar-section-label sidebar-tools-label">
                    YOUR CONTRIBUTION
                </div>

                <div className="sidebar-eco-card">
                    <div className="eco-card-icon">🌿</div>
                    <h3>Green Citizen</h3>
                    <p>Every responsible action makes a difference.</p>

                    <div className="eco-points">
                        <span>⭐</span>
                        <strong>{loading ? "..." : ecoPoints}</strong>
                        <small>Eco points</small>
                    </div>
                </div>

                <div className="sidebar-bottom">
                    <div className="sidebar-help">
                        <span>💚</span>
                        <h4>Need assistance?</h4>
                        <p>Report waste and help create a cleaner tomorrow.</p>
                        <Link to="/report-garbage">Submit a report →</Link>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <span>↪</span> Logout
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="citizen-main">

                {/* TOP HEADER */}
                <header className="citizen-header">
                    <div>
                        <div className="header-eyebrow">
                            CITIZEN CONTROL CENTER
                        </div>
                        <h2>Dashboard Overview</h2>
                        <p>Monitor your contributions and waste collection updates.</p>
                    </div>

                    <div className="header-right">
                        <div className="header-date">
                            <span>📅</span>
                            {new Date().toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric"
                            })}
                        </div>

                        <div className="profile-info">
                            <div className="profile-avatar">
                                {userInitial}
                            </div>
                            <div>
                                <strong>{user?.name || "Citizen"}</strong>
                                <span>Citizen Account</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* 3D WELCOME BANNER */}
                <section className="welcome-section">

                    <div className="welcome-content">
                        <span className="welcome-label">
                            ✨ WELCOME TO YOUR GREEN JOURNEY
                        </span>

                        <h1>
                            Hello, {user?.name || "Citizen"}!
                            <span className="wave-hand">👋</span>
                        </h1>

                        <p>
                            Small actions create big changes.
                            Let's make our neighbourhood cleaner,
                            greener and healthier together.
                        </p>

                        <div className="welcome-actions">
                            <Link
                                to="/report-garbage"
                                className="report-cta"
                            >
                                <span>＋</span> Report Garbage
                            </Link>

                            <Link
                                to="/my-reports"
                                className="welcome-secondary"
                            >
                                Track My Reports →
                            </Link>
                        </div>
                    </div>

                    <div className="welcome-art" aria-hidden="true">
                        <div className="art-orbit orbit-one"></div>
                        <div className="art-orbit orbit-two"></div>
                        <div className="art-glow"></div>
                        <div className="art-circle">
                            <span className="art-tree">🌳</span>
                        </div>
                        <span className="floating-leaf leaf-one">🍃</span>
                        <span className="floating-leaf leaf-two">🌿</span>
                        <span className="floating-leaf leaf-three">✨</span>
                        <div className="art-caption">
                            <span>🌎</span>
                            <div>
                                <strong>Go Green</strong>
                                <small>Live sustainably</small>
                            </div>
                        </div>
                    </div>

                    <div className="welcome-decoration decoration-one"></div>
                    <div className="welcome-decoration decoration-two"></div>
                </section>

                {/* STATISTICS */}
                <section className="dashboard-section">
                    <div className="dashboard-section-heading">
                        <div>
                            <span className="section-kicker">YOUR ACTIVITY</span>
                            <h2>Report Statistics</h2>
                            <p>Your waste reporting progress at a glance.</p>
                        </div>
                        <span className="live-indicator">
                            <span></span> LIVE DATA
                        </span>
                    </div>

                    <div className="stats-section">

                        <div className="stat-card stat-total">
                            <div className="stat-top">
                                <div className="stat-icon">📋</div>
                                <span className="stat-symbol">01</span>
                            </div>
                            <p>Total Reports</p>
                            <h2>{loading ? "..." : totalReports}</h2>
                            <div className="stat-footer">
                                <span>All submissions</span>
                                <span>↗</span>
                            </div>
                        </div>

                        <div className="stat-card stat-pending">
                            <div className="stat-top">
                                <div className="stat-icon">⏳</div>
                                <span className="stat-symbol">02</span>
                            </div>
                            <p>Reported</p>
                            <h2>{loading ? "..." : pendingReports}</h2>
                            <div className="stat-footer">
                                <span>Awaiting action</span>
                                <span>◷</span>
                            </div>
                        </div>

                        <div className="stat-card stat-progress">
                            <div className="stat-top">
                                <div className="stat-icon">🚛</div>
                                <span className="stat-symbol">03</span>
                            </div>
                            <p>In Progress</p>
                            <h2>{loading ? "..." : progressReports}</h2>
                            <div className="stat-footer">
                                <span>Being handled</span>
                                <span>↗</span>
                            </div>
                        </div>

                        <div className="stat-card stat-collected">
                            <div className="stat-top">
                                <div className="stat-icon">✓</div>
                                <span className="stat-symbol">04</span>
                            </div>
                            <p>Collected</p>
                            <h2>{loading ? "..." : collectedReports}</h2>
                            <div className="stat-footer">
                                <span>Collection completed</span>
                                <span>✓</span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* QUICK ACTIONS */}
                <section className="quick-actions-section">
                    <div className="dashboard-section-heading">
                        <div>
                            <span className="section-kicker">GET STARTED</span>
                            <h2>Quick Actions</h2>
                            <p>Access your most-used citizen services.</p>
                        </div>
                    </div>

                    <div className="quick-actions-grid">

                        <Link
                            to="/report-garbage"
                            className="quick-action-card action-report"
                        >
                            <div className="quick-action-icon">📸</div>
                            <div>
                                <h3>Report Waste</h3>
                                <p>Submit a new garbage complaint.</p>
                            </div>
                            <span className="quick-action-arrow">↗</span>
                        </Link>

                        <Link
                            to="/my-reports"
                            className="quick-action-card action-track"
                        >
                            <div className="quick-action-icon">📍</div>
                            <div>
                                <h3>Track Reports</h3>
                                <p>Check the status of your complaints.</p>
                            </div>
                            <span className="quick-action-arrow">↗</span>
                        </Link>

                        <Link
                            to="/my-reports"
                            className="quick-action-card action-history"
                        >
                            <div className="quick-action-icon">📊</div>
                            <div>
                                <h3>Report History</h3>
                                <p>View your previous submissions.</p>
                            </div>
                            <span className="quick-action-arrow">↗</span>
                        </Link>

                    </div>
                </section>

                {/* ACTIVITY AND ECO POINTS */}
                <section className="insights-grid">

                    <div className="activity-card">
                        <div className="section-heading">
                            <div>
                                <span className="section-kicker">REPORT ANALYTICS</span>
                                <h2>Monthly Activity</h2>
                                <p>Your reports over the last six months.</p>
                            </div>
                            <span className="activity-icon">📈</span>
                        </div>

                        {loading ? (
                            <div className="dashboard-message">
                                Loading activity...
                            </div>
                        ) : (
                            <>
                                <div className="activity-chart">
                                    {monthlyActivity.map((item, index) => (
                                        <div
                                            className="chart-column"
                                            key={`${item.label}-${index}`}
                                        >
                                            <span className="chart-value">
                                                {item.count}
                                            </span>

                                            <div className="chart-bar-area">
                                                <div
                                                    className="chart-bar"
                                                    style={{
                                                        height: `${Math.max(
                                                            (item.count / maxActivity) * 100,
                                                            5
                                                        )}%`
                                                    }}
                                                ></div>
                                            </div>

                                            <span className="chart-month">
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="chart-legend">
                                    <span></span>
                                    Your submitted reports
                                </div>
                            </>
                        )}
                    </div>

                    <div className="impact-card">
                        <div className="impact-decoration"></div>
                        <span className="section-kicker">YOUR GREEN IMPACT</span>
                        <div className="impact-illustration">🌎</div>
                        <h2>{loading ? "..." : ecoPoints} Eco Points</h2>
                        <p>
                            Earn 10 points for every collected report
                            verified by you.
                        </p>

                        <div className="impact-progress">
                            <div>
                                <span>Verified collections</span>
                                <strong>
                                    {loading ? "..." : verifiedReports}
                                </strong>
                            </div>
                            <div className="impact-progress-track">
                                <span
                                    style={{
                                        width: `${Math.min(
                                            verifiedReports * 10,
                                            100
                                        )}%`
                                    }}
                                ></span>
                            </div>
                        </div>

                        <div className="impact-badge">
                            🏅 {verifiedReports > 0
                                ? "Green Contributor"
                                : "Green Citizen Starter"}
                        </div>
                    </div>

                </section>

                {/* RECENT REPORTS */}
                <section className="recent-reports">
                    <div className="section-heading">
                        <div>
                            <span className="section-kicker">COMPLAINT MANAGEMENT</span>
                            <h2>Recent Reports</h2>
                            <p>Stay updated on your latest garbage complaints.</p>
                        </div>

                        <Link to="/my-reports" className="view-all">
                            View All Reports →
                        </Link>
                    </div>

                    {loading && (
                        <div className="dashboard-message">
                            <div className="loading-spinner"></div>
                            Loading your reports...
                        </div>
                    )}

                    {error && (
                        <div className="dashboard-error">
                            ⚠ {error}
                        </div>
                    )}

                    {!loading && !error && reports.length === 0 && (
                        <div className="empty-reports">
                            <div className="empty-icon">🗑️</div>
                            <h3>Your clean-city journey starts here!</h3>
                            <p>
                                You haven't submitted any garbage complaints yet.
                                Report an issue in your area to get started.
                            </p>
                            <Link to="/report-garbage">
                                ＋ Submit Your First Report
                            </Link>
                        </div>
                    )}

                    {!loading && !error && reports.length > 0 && (
                        <div className="reports-table-wrapper">
                            <table className="reports-table">
                                <thead>
                                    <tr>
                                        <th>TRACKING ID</th>
                                        <th>AREA</th>
                                        <th>WASTE TYPE</th>
                                        <th>PRIORITY</th>
                                        <th>STATUS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {reports.slice(0, 5).map((report) => (
                                        <tr key={report._id}>
                                            <td>
                                                <strong className="tracking-id">
                                                    {report.trackingId || "N/A"}
                                                </strong>
                                            </td>

                                            <td>{report.area || "Not specified"}</td>

                                            <td>
                                                <span className="waste-type">
                                                    {report.wasteType || "Other"}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`priority-badge ${(report.priorityLevel || "Medium").toLowerCase()}`}
                                                >
                                                    {report.priorityLevel || "Medium"}
                                                </span>
                                            </td>

                                            <td>
                                                <span
                                                    className={`status-badge ${(report.status || "Reported").toLowerCase().replace(" ", "-")}`}
                                                >
                                                    {report.status || "Reported"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                {/* ENVIRONMENTAL AWARENESS */}
                <section className="awareness-card">
                    <div className="awareness-icon">{currentTip.icon}</div>

                    <div className="awareness-content">
                        <span className="section-kicker">GREEN LIVING TIP</span>
                        <h2>{currentTip.title}</h2>
                        <p>{currentTip.description}</p>
                    </div>

                    <button
                        className="tip-next-button"
                        onClick={() =>
                            setTipIndex((previous) => (previous + 1) % tips.length)
                        }
                    >
                        Next Tip →
                    </button>
                </section>

                <footer className="citizen-footer">
                    <span>♻</span>
                    <p>
                        © 2026 CleanCity. Report Smart. Collect Faster.
                        Keep Your City Clean.
                    </p>
                    <span>MADE FOR A GREENER TOMORROW 🌱</span>
                </footer>

            </main>
        </div>
    );
}

export default CitizenDashboard;
