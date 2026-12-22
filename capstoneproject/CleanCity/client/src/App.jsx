
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminRegister from "./pages/AdminRegister";

import CitizenDashboard from "./pages/CitizenDashboard";
import ReportGarbage from "./pages/ReportGarbage";
import MyReports from "./pages/MyReports";
import AdminDashboard from "./pages/AdminDashboard";

// Protected Route
const ProtectedRoute = ({ children, role }) => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || !user) {
        return (
            <Navigate
                to={role === "admin" ? "/admin-login" : "/citizen-login"}
                replace
            />
        );
    }

    if (user.role !== role) {
        return (
            <Navigate
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                replace
            />
        );
    }

    return children;
};

function App() {
    return (
        <LanguageProvider>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>

                        {/* Home Page - Design Unchanged */}
                        <Route path="/" element={<Home />} />

                        {/* Citizen Portal - Redirect to Citizen Login */}
                        <Route
                            path="/citizen"
                            element={<Navigate to="/citizen-login" replace />}
                        />

                        {/* Citizen Login */}
                        <Route
                            path="/login"
                            element={<Navigate to="/citizen-login" replace />}
                        />

                        <Route path="/citizen-login" element={<Login />} />

                        {/* Citizen Registration */}
                        <Route path="/register" element={<Register />} />

                        {/* Admin Login */}
                        <Route path="/admin-login" element={<Login />} />

                        {/* Admin Registration */}
                        <Route
                            path="/admin-register"
                            element={<AdminRegister />}
                        />

                        {/* Citizen Dashboard */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute role="user">
                                    <CitizenDashboard />
                                </ProtectedRoute>
                            }
                        />

                        {/* Report Garbage */}
                        <Route
                            path="/report-garbage"
                            element={
                                <ProtectedRoute role="user">
                                    <ReportGarbage />
                                </ProtectedRoute>
                            }
                        />

                        {/* My Reports */}
                        <Route
                            path="/my-reports"
                            element={
                                <ProtectedRoute role="user">
                                    <MyReports />
                                </ProtectedRoute>
                            }
                        />

                        {/* Admin Dashboard */}
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        {/* Invalid URL */}
                        <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                        />

                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </LanguageProvider>
    );
}

export default App;
