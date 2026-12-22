
import { useEffect, useState } from "react";
import apiRequest from "../services/api";
import "./MyReports.css";

function MyReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [feedback, setFeedback] = useState({});
    const [message, setMessage] = useState("");

    const fetchReports = async () => {
        try {
            setLoading(true);
            const data = await apiRequest("/reports/my-reports");
            setReports(data.reports || []);
            setError("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const verifyCollection = async (id) => {
        try {
            setMessage("");
            const data = await apiRequest(`/reports/${id}/verify`, {
                method: "PUT",
                body: JSON.stringify({
                    feedback: feedback[id] || ""
                })
            });

            setMessage(data.message || "Collection verified successfully!");
            await fetchReports();
        } catch (err) {
            setError(err.message);
        }
    };

    const getStatusClass = (status) =>
        status?.toLowerCase().replace(/\s+/g, "-");

    if (loading) {
        return <div className="reports-loading">Loading your complaints...</div>;
    }

    return (
        <div className="my-reports-page">
            <header className="reports-header">
                <div>
                    <h1>My Complaints</h1>
                    <p>Track and manage your garbage collection complaints.</p>
                </div>
                <a href="/dashboard">Back to Dashboard</a>
            </header>

            {error && <div className="reports-error">{error}</div>}
            {message && <div className="reports-success">{message}</div>}

            {reports.length === 0 ? (
                <div className="empty-reports">
                    <h2>No complaints yet</h2>
                    <p>You haven't submitted any garbage complaints.</p>
                    <a href="/report-garbage">Report Garbage</a>
                </div>
            ) : (
                <div className="reports-list">
                    {reports.map((report) => (
                        <article className="report-card" key={report._id}>
                            <div className="report-card-header">
                                <div>
                                    <span className="tracking-label">Tracking ID</span>
                                    <h3>{report.trackingId}</h3>
                                </div>
                                <span className={`status-badge ${getStatusClass(report.status)}`}>
                                    {report.status}
                                </span>
                            </div>

                            <div className="report-details">
                                <p><strong>Area:</strong> {report.area}</p>
                                <p><strong>Landmark:</strong> {report.landmark}</p>
                                <p><strong>Waste type:</strong> {report.wasteType}</p>
                                <p><strong>Collection size:</strong> {report.collectionSize}</p>
                                <p><strong>Priority:</strong> {report.priorityLevel}</p>
                                <p><strong>Description:</strong> {report.description}</p>
                                <p>
                                    <strong>Reported on:</strong>{" "}
                                    {new Date(report.createdAt).toLocaleString()}
                                </p>
                            </div>

                            {report.isOverdue && (
                                <p className="overdue-message">
                                    This complaint is overdue.
                                </p>
                            )}

                            {report.status === "Collected" && (
                                <div className="verification-section">
                                    {report.citizenVerified ? (
                                        <div className="verified-message">
                                            <strong>Collection verified</strong>
                                            <p>{report.citizenFeedback || "No feedback provided."}</p>
                                        </div>
                                    ) : (
                                        <>
                                            <h4>Confirm garbage collection</h4>
                                            <textarea
                                                placeholder="Share your feedback (optional)"
                                                maxLength={500}
                                                value={feedback[report._id] || ""}
                                                onChange={(e) =>
                                                    setFeedback({
                                                        ...feedback,
                                                        [report._id]: e.target.value
                                                    })
                                                }
                                            />
                                            <button onClick={() => verifyCollection(report._id)}>
                                                Verify Collection
                                            </button>
                                        </>
                                    )}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyReports;
