// context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL || 'https://e-commerce-production-ba09.up.railway.app/';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [idToken, setIdToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // app load pe check chal raha hai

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

  const isLoggedIn = !!idToken; // yahi global check hai

  return (
    <AuthContext.Provider
      value={{ idToken, setIdToken, user, setUser, loading, isLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);