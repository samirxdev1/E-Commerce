// context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
const AuthContext = createContext();

import logoutUser from "../api/logout";

export const AuthProvider = ({ children }) => {
  const [idToken, setIdToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await axios.post(
          `${BASE_SERVER_URL}api/auth/refresh`,
          {},
          { withCredentials: true }
        );
        setIdToken(res.data.idToken);

        // Optional: /me call karke full profile bhi le sakte ho
        const meRes = await axios.get(`${BASE_SERVER_URL}api/auth/me`, {
          headers: { Authorization: `Bearer ${res.data.idToken}` },
        });
        setUser(meRes.data);
      } catch (err) {
        setIdToken(null);
        setUser(null);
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