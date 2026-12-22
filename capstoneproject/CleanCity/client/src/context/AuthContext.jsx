
import { createContext, useContext, useState } from "react";
import apiRequest from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [loading, setLoading] = useState(false);

    // Save login session
    const saveSession = (data) => {
        const token = data.token;
        const userData = data.user;

        if (!token || !userData) {
            throw new Error("Login response is missing token or user details.");
        }

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);
    };

    // Citizen registration
    const register = async (formData) => {
        setLoading(true);

        try {
            return await apiRequest("/auth/register", {
                method: "POST",
                body: JSON.stringify(formData)
            });
        } finally {
            setLoading(false);
        }
    };

    // Admin registration
    const adminRegister = async (formData) => {
        setLoading(true);

        try {
            return await apiRequest("/auth/admin-register", {
                method: "POST",
                body: JSON.stringify(formData)
            });
        } finally {
            setLoading(false);
        }
    };

    // Login with role validation
    const login = async (email, password, expectedRole) => {
        setLoading(true);

        try {
            const data = await apiRequest("/auth/login", {
                method: "POST",
                body: JSON.stringify({ email, password })
            });

            if (!data.user || !data.token) {
                throw new Error("Invalid login response from server.");
            }

            if (expectedRole && data.user.role !== expectedRole) {
                throw new Error(
                    expectedRole === "admin"
                        ? "Access denied. Please use an Admin account."
                        : "Please use your Citizen account."
                );
            }

            saveSession(data);
            return data;

        } finally {
            setLoading(false);
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        register,
        adminRegister,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};
