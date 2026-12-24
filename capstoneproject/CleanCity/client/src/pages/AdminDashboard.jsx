import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_BASE_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API = `${API_BASE_URL}/api`;

const getToken = () => localStorage.getItem("token");

async function apiRequest(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
            ...options.headers
        }
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(result.message || "Request failed.");
    }

    return result;
}

const unwrapReports = (result) => {
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.reports)) return result.reports;
    if (Array.isArray(result?.data?.reports)) return result.data.reports;
    if (Array.isArray(result?.data)) return result.data;
    return [];
};

const number = (value) => Number(value || 0);

const formatDate = (value) => {
    if (!value) return "N/A";
    return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const quantityLevel = (report) => {
    if (report.quantityLevel) return report.quantityLevel;

    const levels = {
        Small: "Low",
        Medium: "Medium",
        Large: "High"
    };

    return levels[report.collectionSize] || "Medium";
};

const priorityClass = (priority) => {
    return String(priority || "P4").toLowerCase();
};

function StatCard({ icon, label, value, note, color }) {
    return (
        <div className={`admin-stat-card ${color || ""}`}>
            <div className="stat-card-top">
                <span className="stat-icon">{icon}</span>
                <span className="stat-note">{note}</span>
            </div>
            <h2>{value}</h2>
            <p>{label}</p>
        </div>
    );
}

function BarGraph({ items, color = "green" }) {
    const maximum = Math.max(1, ...items.map((item) => item.value));

    if (!items.length) {
        return <div className="graph-empty">No graph data available.</div>;
    }

    return (
        <div className="bar-graph">
            {items.map((item, index) => (
                <div className="bar-row" key={`${item.label}-${index}`}>
                    <div className="bar-label" title={item.label}>
                        {item.label}
                    </div>
                    <div className="bar-track">
                        <div
                            className={`bar-fill ${color}`}
                            style={{
                                width: `${(item.value / maximum) * 100}%`
                            }}
                        />
                    </div>
                    <strong className="bar-value">{item.value}</strong>
                </div>
            ))}
        </div>
    );
}

function DonutGraph({ items }) {
    const total = items.reduce((sum, item) => sum + item.value, 0);

    const colors = ["#0f9f6e", "#f59e0b", "#64748b"];
    let current = 0;

    const segments = items.map((item, index) => {
        const start = current;
        const percentage = total ? (item.value / total) * 100 : 0;
        current += percentage;

        return `${colors[index % colors.length]} ${start}% ${current}%`;
    });

    const background = total
        ? `conic-gradient(${segments.join(", ")})`
        : "#e5e7eb";

    return (
        <div className="donut-layout">
            <div
                className="donut-chart"
                style={{ background }}
            >
                <div className="donut-center">
                    <strong>{total}</strong>
                    <span>Reports</span>
                </div>
            </div>

            <div className="donut-legend">
                {items.map((item, index) => (
                    <div className="legend-item" key={item.label}>
                        <span
                            className="legend-dot"
                            style={{
                                background: colors[index % colors.length]
                            }}
                        />
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function AdminDashboard() {
    const navigate = useNavigate();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [period, setPeriod] = useState("all");

    const [selectedReport, setSelectedReport] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    const [newStatus, setNewStatus] = useState("Reported");
    const [newQuantity, setNewQuantity] = useState("Small");
    const [newPriority, setNewPriority] = useState("P4");
    const [priorityReason, setPriorityReason] = useState("");

    const loadDashboard = useCallback(async (showRefresh = false) => {
        try {
            if (showRefresh) setRefreshing(true);
            else setLoading(true);

            setError("");

            const result = await apiRequest("/admin/reports");
            setReports(unwrapReports(result));
        } catch (err) {
            setError(err.message || "Unable to load dashboard.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    const filteredReports = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        return reports.filter((report) => {
            const citizen =
                report.reportedBy?.name ||
                report.reportedBy?.fullName ||
                "Unknown";

            const matchesSearch =
                !searchText ||
                [
                    report.trackingId,
                    citizen,
                    report.area,
                    report.landmark,
                    report.wasteType
                ].some((value) =>
                    String(value || "").toLowerCase().includes(searchText)
                );

            const matchesStatus =
                statusFilter === "All" || report.status === statusFilter;

            const matchesPriority =
                priorityFilter === "All" ||
                (report.priorityTier || "P4") === priorityFilter;

            return matchesSearch && matchesStatus && matchesPriority;
        });
    }, [reports, search, statusFilter, priorityFilter]);

    const stats = useMemo(() => {
        const total = reports.length;
        const reported = reports.filter((r) => r.status === "Reported").length;
        const inProgress = reports.filter((r) => r.status === "In Progress").length;
        const collected = reports.filter((r) => r.status === "Collected").length;
        const highPriority = reports.filter((r) =>
            ["P1", "P2"].includes(r.priorityTier)
        ).length;
        const overdue = reports.filter((r) => r.isOverdue).length;

        return {
            total,
            reported,
            inProgress,
            collected,
            highPriority,
            overdue
        };
    }, [reports]);

    const priorityData = useMemo(() => {
        return ["P1", "P2", "P3", "P4"].map((priority) => ({
            label: priority,
            value: reports.filter(
                (report) => (report.priorityTier || "P4") === priority
            ).length
        }));
    }, [reports]);

    const statusData = useMemo(() => {
        return [
            {
                label: "Reported",
                value: reports.filter((r) => r.status === "Reported").length
            },
            {
                label: "In Progress",
                value: reports.filter((r) => r.status === "In Progress").length
            },
            {
                label: "Collected",
                value: reports.filter((r) => r.status === "Collected").length
            }
        ];
    }, [reports]);

    const quantityData = useMemo(() => {
        return ["Low", "Medium", "High"].map((level) => ({
            label: level,
            value: reports.filter(
                (report) => quantityLevel(report) === level
            ).length
        }));
    }, [reports]);

    const hotspotData = useMemo(() => {
        const areaCounts = {};

        reports.forEach((report) => {
            const area = String(report.area || "Unknown Area").trim();
            areaCounts[area] = (areaCounts[area] || 0) + 1;
        });

        return Object.entries(areaCounts)
            .map(([label, value]) => ({ label, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 8);
    }, [reports]);

    const wasteTypeData = useMemo(() => {
        const counts = {};

        reports.forEach((report) => {
            const type = report.wasteType || "Other";
            counts[type] = (counts[type] || 0) + 1;
        });

        return Object.entries(counts)
            .map(([label, value]) => ({ label, value }))
            .sort((a, b) => b.value - a.value);
    }, [reports]);

    const openReport = (report) => {
        setSelectedReport(report);
        setNewStatus(report.status || "Reported");
        setNewQuantity(report.collectionSize || "Small");
        setNewPriority(report.priorityTier || "P4");
        setPriorityReason(report.priorityOverrideReason || "");
    };

    const updateStatus = async () => {
        if (!selectedReport) return;

        try {
            setActionLoading(true);

            await apiRequest(
                `/admin/reports/${selectedReport._id}/status`,
                {
                    method: "PUT",
                    body: JSON.stringify({ status: newStatus })
                }
            );

            setSelectedReport(null);
            await loadDashboard(true);
            alert("Complaint status updated successfully.");
        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const updateQuantity = async () => {
        if (!selectedReport) return;

        try {
            setActionLoading(true);

            await apiRequest(
                `/admin/reports/${selectedReport._id}/quantity`,
                {
                    method: "PUT",
                    body: JSON.stringify({ collectionSize: newQuantity })
                }
            );

            setSelectedReport(null);
            await loadDashboard(true);
            alert("Waste quantity updated successfully.");
        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const updatePriority = async () => {
        if (!selectedReport) return;

        if (!priorityReason.trim()) {
            alert("Please enter a reason for changing the priority.");
            return;
        }

        try {
            setActionLoading(true);

            await apiRequest(
                `/admin/reports/${selectedReport._id}/priority`,
                {
                    method: "PUT",
                    body: JSON.stringify({
                        priorityTier: newPriority,
                        priorityOverrideReason: priorityReason
                    })
                }
            );

            setSelectedReport(null);
            await loadDashboard(true);
            alert("Priority updated successfully.");
        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const recalculatePriorities = async () => {
        if (!window.confirm("Recalculate priorities for all complaints?")) {
            return;
        }

        try {
            setActionLoading(true);

            await apiRequest("/admin/recalculate-priorities", {
                method: "PUT"
            });

            await loadDashboard(true);
            alert("All complaint priorities recalculated.");
        } catch (err) {
            alert(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const deleteReport = async (report) => {
        if (!window.confirm(
            `Delete complaint ${report.trackingId || ""}?`
        )) {
            return;
        }

        try {
            await apiRequest(`/admin/reports/${report._id}`, {
                method: "DELETE"
            });

            setSelectedReport(null);
            await loadDashboard(true);
            alert("Complaint deleted successfully.");
        } catch (err) {
            alert(err.message);
        }
    };

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    const citizenName = (report) =>
        report.reportedBy?.name ||
        report.reportedBy?.fullName ||
        "Unknown Citizen";

    const attachmentUrl = (filePath) => {
        if (!filePath) return "#";
        if (/^https?:\/\//i.test(filePath)) return filePath;
        return `${API_BASE_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
    };

    return (
        <div className="admin-page">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <span className="brand-icon">♻</span>
                    <div>
                        <h2>CleanCity</h2>
                        <p>SMART ADMIN</p>
                    </div>
                </div>

                <div className="admin-profile">
                    <div className="admin-avatar">A</div>
                    <div>
                        <strong>Administrator</strong>
                        <span>Control Center</span>
                    </div>
                </div>

                <nav className="admin-nav">
                    <button onClick={() => scrollTo("overview")}>
                        <span>▦</span> Overview
                    </button>
                    <button onClick={() => scrollTo("complaints")}>
                        <span>▤</span> Complaints
                    </button>
                    <button onClick={() => scrollTo("priority")}>
                        <span>⚡</span> Priority Management
                    </button>
                    <button onClick={() => scrollTo("hotspots")}>
                        <span>⌖</span> AI Hotspot Analysis
                    </button>
                    <button onClick={() => scrollTo("analytics")}>
                        <span>▥</span> Analytics
                    </button>
                </nav>

                <div className="sidebar-bottom">
                    <p>CleanCity Management</p>
                    <button onClick={() => navigate("/")}>
                        ← Citizen Portal
                    </button>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <span className="topbar-label">CLEAN CITY MANAGEMENT</span>
                        <h1>Admin Dashboard</h1>
                        <p>Monitor complaints, waste priorities and collection activity.</p>
                    </div>

                    <button
                        className="refresh-button"
                        onClick={() => loadDashboard(true)}
                        disabled={refreshing}
                    >
                        {refreshing ? "Refreshing..." : "↻ Refresh"}
                    </button>
                </header>

                {error && (
                    <div className="admin-error">
                        {error}
                        <button onClick={() => loadDashboard(true)}>Retry</button>
                    </div>
                )}

                {loading ? (
                    <div className="admin-loading">Loading dashboard data...</div>
                ) : (
                    <>
                        <section id="overview" className="admin-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-eyebrow">LIVE MONITORING</span>
                                    <h2>Performance Overview</h2>
                                    <p>Current waste complaint activity</p>
                                </div>
                                <span className="live-indicator">● LIVE DATA</span>
                            </div>

                            <div className="stats-grid">
                                <StatCard
                                    icon="▤"
                                    label="Total Complaints"
                                    value={stats.total}
                                    note="All reports"
                                    color="stat-green"
                                />
                                <StatCard
                                    icon="◷"
                                    label="Pending Complaints"
                                    value={stats.reported}
                                    note="Awaiting action"
                                    color="stat-orange"
                                />
                                <StatCard
                                    icon="↻"
                                    label="In Progress"
                                    value={stats.inProgress}
                                    note="Being handled"
                                    color="stat-blue"
                                />
                                <StatCard
                                    icon="✓"
                                    label="Collected"
                                    value={stats.collected}
                                    note="Completed"
                                    color="stat-purple"
                                />
                                <StatCard
                                    icon="⚡"
                                    label="High Priority"
                                    value={stats.highPriority}
                                    note="P1 and P2"
                                    color="stat-red"
                                />
                                <StatCard
                                    icon="!"
                                    label="Overdue Reports"
                                    value={stats.overdue}
                                    note="Needs attention"
                                    color="stat-dark"
                                />
                            </div>
                        </section>

                        <section id="priority" className="admin-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-eyebrow">SMART PRIORITIZATION</span>
                                    <h2>Priority Management</h2>
                                    <p>Complaint distribution by priority level</p>
                                </div>
                                <button
                                    className="primary-button"
                                    onClick={recalculatePriorities}
                                    disabled={actionLoading}
                                >
                                    ↻ Recalculate Priorities
                                </button>
                            </div>

                            <div className="priority-grid">
                                {priorityData.map((item) => (
                                    <div
                                        className={`priority-card ${priorityClass(item.label)}`}
                                        key={item.label}
                                    >
                                        <span>{item.label}</span>
                                        <strong>{item.value}</strong>
                                        <small>
                                            {item.label === "P1" ? "Critical" :
                                                item.label === "P2" ? "High" :
                                                    item.label === "P3" ? "Medium" : "Low"}
                                        </small>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section id="hotspots" className="admin-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-eyebrow">AREA INTELLIGENCE</span>
                                    <h2>AI Hotspot Analysis</h2>
                                    <p>Areas ranked by the number of reported complaints</p>
                                </div>
                                <span className="graph-tag">AREA-WISE GRAPH</span>
                            </div>

                            <div className="admin-panel">
                                <div className="panel-heading">
                                    <div>
                                        <h3>Garbage Complaint Hotspots</h3>
                                        <p>Top 8 areas based on actual complaint records</p>
                                    </div>
                                    <span className="panel-icon">⌖</span>
                                </div>

                                {hotspotData.length ? (
                                    <BarGraph items={hotspotData} color="green" />
                                ) : (
                                    <div className="graph-empty">
                                        No hotspot data available yet.
                                    </div>
                                )}

                                <p className="graph-footnote">
                                    Higher bar values indicate more complaints in that area.
                                    This graph shows recorded complaint concentration; it does
                                    not independently predict future waste accumulation.
                                </p>
                            </div>
                        </section>

                        <section id="analytics" className="admin-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-eyebrow">DATA INSIGHTS</span>
                                    <h2>Waste Analytics</h2>
                                    <p>Visual summary of complaints, priorities and quantities</p>
                                </div>
                                <span className="graph-tag">LIVE GRAPHS</span>
                            </div>

                            <div className="analytics-grid">
                                <div className="admin-panel">
                                    <div className="panel-heading">
                                        <div>
                                            <h3>Complaint Status</h3>
                                            <p>Reported, in progress and collected</p>
                                        </div>
                                    </div>
                                    <DonutGraph items={statusData} />
                                </div>

                                <div className="admin-panel">
                                    <div className="panel-heading">
                                        <div>
                                            <h3>Priority Distribution</h3>
                                            <p>Number of complaints under each priority</p>
                                        </div>
                                    </div>
                                    <BarGraph items={priorityData} color="orange" />
                                </div>

                                <div className="admin-panel">
                                    <div className="panel-heading">
                                        <div>
                                            <h3>Quantity Level</h3>
                                            <p>Low, medium and high waste quantities</p>
                                        </div>
                                    </div>
                                    <BarGraph items={quantityData} color="blue" />
                                </div>

                                <div className="admin-panel">
                                    <div className="panel-heading">
                                        <div>
                                            <h3>Waste Type Analysis</h3>
                                            <p>Complaints grouped by waste category</p>
                                        </div>
                                    </div>
                                    <BarGraph items={wasteTypeData} color="green" />
                                </div>
                            </div>
                        </section>

                        <section id="complaints" className="admin-section">
                            <div className="section-heading">
                                <div>
                                    <span className="section-eyebrow">REPORT MANAGEMENT</span>
                                    <h2>All Complaints</h2>
                                    <p>View and manage citizen waste complaints</p>
                                </div>
                                <span className="total-label">
                                    {filteredReports.length} Records
                                </span>
                            </div>

                            <div className="admin-panel complaints-panel">
                                <div className="filter-row">
                                    <input
                                        type="search"
                                        placeholder="Search tracking ID, citizen, area..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />

                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                    >
                                        <option value="All">All Status</option>
                                        <option value="Reported">Reported</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Collected">Collected</option>
                                    </select>

                                    <select
                                        value={priorityFilter}
                                        onChange={(e) => setPriorityFilter(e.target.value)}
                                    >
                                        <option value="All">All Priorities</option>
                                        <option value="P1">P1</option>
                                        <option value="P2">P2</option>
                                        <option value="P3">P3</option>
                                        <option value="P4">P4</option>
                                    </select>
                                </div>

                                <div className="table-wrapper">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Tracking ID</th>
                                                <th>Citizen</th>
                                                <th>Location</th>
                                                <th>Waste Type</th>
                                                <th>Quantity Level</th>
                                                <th>Priority</th>
                                                <th>Status</th>
                                                <th>Date</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredReports.length ? (
                                                filteredReports.map((report) => (
                                                    <tr key={report._id}>
                                                        <td className="tracking-cell">
                                                            {report.trackingId || "N/A"}
                                                        </td>
                                                        <td>{citizenName(report)}</td>
                                                        <td>
                                                            <strong>{report.area || "N/A"}</strong>
                                                            <small>{report.landmark || ""}</small>
                                                        </td>
                                                        <td>{report.wasteType || "Other"}</td>
                                                        <td>
                                                            <span className={`quantity-badge quantity-${quantityLevel(report).toLowerCase()}`}>
                                                                {quantityLevel(report)}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className={`priority-badge ${priorityClass(report.priorityTier)}`}>
                                                                {report.priorityTier || "P4"}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className={`status-badge status-${String(report.status || "Reported").toLowerCase().replace(/\s+/g, "-")}`}>
                                                                {report.status || "Reported"}
                                                            </span>
                                                        </td>
                                                        <td>{formatDate(report.createdAt)}</td>
                                                        <td>
                                                            <button
                                                                className="view-button"
                                                                onClick={() => openReport(report)}
                                                            >
                                                                Manage
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="9" className="empty-table">
                                                        No complaints found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </section>
                    </>
                )}

                <footer className="admin-footer">
                    <span>♻ CleanCity Smart Waste Management System</span>
                    <span>Administrator Control Center</span>
                </footer>
            </main>

            {selectedReport && (
                <div
                    className="modal-overlay"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setSelectedReport(null);
                        }
                    }}
                >
                    <div className="report-modal">
                        <div className="modal-header">
                            <div>
                                <span className="section-eyebrow">COMPLAINT DETAILS</span>
                                <h2>{selectedReport.trackingId || "Report Details"}</h2>
                            </div>
                            <button
                                className="modal-close"
                                onClick={() => setSelectedReport(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="modal-details">
                            <div>
                                <span>Citizen</span>
                                <strong>{citizenName(selectedReport)}</strong>
                            </div>
                            <div>
                                <span>Email</span>
                                <strong>{selectedReport.reportedBy?.email || "N/A"}</strong>
                            </div>
                            <div>
                                <span>Area</span>
                                <strong>{selectedReport.area || "N/A"}</strong>
                            </div>
                            <div>
                                <span>Landmark</span>
                                <strong>{selectedReport.landmark || "N/A"}</strong>
                            </div>
                            <div>
                                <span>Waste Type</span>
                                <strong>{selectedReport.wasteType || "Other"}</strong>
                            </div>
                            <div>
                                <span>Quantity Level</span>
                                <strong>{quantityLevel(selectedReport)}</strong>
                            </div>
                            <div>
                                <span>Priority</span>
                                <strong>{selectedReport.priorityTier || "P4"}</strong>
                            </div>
                            <div>
                                <span>Reported Date</span>
                                <strong>{formatDate(selectedReport.createdAt)}</strong>
                            </div>
                        </div>

                        <div className="modal-description">
                            <span>Description</span>
                            <p>{selectedReport.description || "No description provided."}</p>
                        </div>

                        {selectedReport.attachments?.length > 0 && (
                            <div className="modal-description">
                                <span>Attachments</span>
                                <div className="attachment-list">
                                    {selectedReport.attachments.map((file, index) => (
                                        <a
                                            key={file._id || index}
                                            href={attachmentUrl(file.filePath)}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            📎 {file.originalName || file.fileName || "View attachment"}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="modal-actions-grid">
                            <div className="modal-action-box">
                                <h3>Update Status</h3>
                                <select
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                >
                                    <option value="Reported">Reported</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Collected">Collected</option>
                                </select>
                                <button
                                    className="primary-button full-button"
                                    onClick={updateStatus}
                                    disabled={actionLoading}
                                >
                                    Save Status
                                </button>
                            </div>

                            <div className="modal-action-box">
                                <h3>Update Waste Quantity</h3>
                                <select
                                    value={newQuantity}
                                    onChange={(e) => setNewQuantity(e.target.value)}
                                >
                                    <option value="Small">Small</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Large">Large</option>
                                </select>
                                <button
                                    className="primary-button full-button"
                                    onClick={updateQuantity}
                                    disabled={actionLoading}
                                >
                                    Save Quantity
                                </button>
                            </div>

                            <div className="modal-action-box modal-action-wide">
                                <h3>Manual Priority Override</h3>
                                <select
                                    value={newPriority}
                                    onChange={(e) => setNewPriority(e.target.value)}
                                >
                                    <option value="P1">P1 - Critical</option>
                                    <option value="P2">P2 - High</option>
                                    <option value="P3">P3 - Medium</option>
                                    <option value="P4">P4 - Low</option>
                                </select>
                                <textarea
                                    placeholder="Enter reason for priority change..."
                                    value={priorityReason}
                                    onChange={(e) => setPriorityReason(e.target.value)}
                                />
                                <button
                                    className="primary-button full-button"
                                    onClick={updatePriority}
                                    disabled={actionLoading}
                                >
                                    Save Priority
                                </button>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button
                                className="delete-button"
                                onClick={() => deleteReport(selectedReport)}
                                disabled={actionLoading}
                            >
                                Delete Complaint
                            </button>
                            <button
                                className="secondary-button"
                                onClick={() => setSelectedReport(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}