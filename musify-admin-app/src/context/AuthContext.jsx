import axios from "axios";
import { createContext, useContext, useState } from "react";
import { API_BASE_URL } from "../api";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("adminToken") || null);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token: receivedToken, email: receivedEmail, role } = response.data;

      if (response.status !== 200 || !receivedToken) {
        return { success: false, message: "Login failed" };
      }

      if (role !== "ADMIN") {
        return {
          success: false,
          message: "This account does not have admin access.",
        };
      }

      setToken(receivedToken);
      setUser({ email: receivedEmail, role });
      localStorage.setItem("adminToken", receivedToken);
      localStorage.setItem(
        "adminData",
        JSON.stringify({ email: receivedEmail, role }),
      );

      return { success: true, message: "Login successful" };
    } catch (error) {
      const data = error.response?.data;
      return {
        success: false,
        message:
          (typeof data === "string" ? data : data?.message) ||
          "An error occurred during login",
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
  };

  const isAuthenticated = () => !!token && !!user;

  const contextValue = {
    user,
    token,
    login,
    logout,
    isAuthenticated,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
