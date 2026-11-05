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
  const [token, setToken] = useState(localStorage.getItem("userToken") || null);
  const [loading, setLoading] = useState(false);

  const register = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
        email,
        password,
      });
      if (response.status === 200) {
        // Handle successful registration
        return {
          success: true,
          message: "Registration successful",
        };
      } else {
        return {
          success: false,
          message: response.data.message || "Registration failed",
        };
      }
    } catch (error) {
      const data = error.response?.data;
      return {
        success: false,
        message:
          (typeof data === "string" ? data : data?.message) ||
          "An error occurred during registration",
      };
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      const { token: receivedToken, email: receivedEmail, role } = response.data;
      const validRoles = ["USER", "ADMIN"];

      if (response.status !== 200 || !receivedToken || !validRoles.includes(role)) {
        return {
          success: false,
          message: "Login failed: the server did not return a valid account role",
        };
      }

      setToken(receivedToken);
      setUser({ email: receivedEmail, role });
      localStorage.setItem("userToken", receivedToken);
      localStorage.setItem(
        "userData",
        JSON.stringify({ email: receivedEmail, role }),
      );

      return {
        success: true,
        message: "Login successful",
      };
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
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
  };

  const isAuthenticated = () => {
    return !!token && !!user;
  }

  const contextValue = {
    user: user,
    token: token,
    login: login,
    logout: logout,
    register: register,
    isAuthenticated: isAuthenticated,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
