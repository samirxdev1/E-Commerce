// context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
const AuthContext = createContext();

import logoutUser from "../api/logout";

export const AuthProvider = ({ children }) => {
  const [idToken, setIdToken] = useState(() => localStorage.getItem("idToken") || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);

  // Sync token with localStorage
  useEffect(() => {
    if (idToken) {
      localStorage.setItem("idToken", idToken);
    } else {
      localStorage.removeItem("idToken");
    }
  }, [idToken]);

  // Sync user with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await axios.post(
          `${BASE_SERVER_URL}api/auth/refresh`,
          {},
          { withCredentials: true }
        );
        setIdToken(res.data.idToken);

        const meRes = await axios.get(`${BASE_SERVER_URL}api/auth/me`, {
          headers: { Authorization: `Bearer ${res.data.idToken}` },
        });
        setUser(meRes.data);
      } catch (err) {
        // Fallback: If refresh fails but we have a token in localStorage, verify it
        const currentToken = localStorage.getItem("idToken");
        if (currentToken) {
          try {
            const meRes = await axios.get(`${BASE_SERVER_URL}api/auth/me`, {
              headers: { Authorization: `Bearer ${currentToken}` },
            });
            setUser(meRes.data);
            return; // Successfully verified via localStorage token
          } catch (meErr) {
            // Token is invalid, clear it
            setIdToken(null);
            setUser(null);
          }
        } else {
          setIdToken(null);
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  const logout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      setIdToken(null);
      setUser(null);
      localStorage.removeItem("idToken");
      localStorage.removeItem("user");
    }
  };

  const isLoggedIn = !!idToken;

  return (
    <AuthContext.Provider
      value={{ idToken, setIdToken, user, setUser, loading, isLoggedIn, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);