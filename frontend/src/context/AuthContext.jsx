// context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const BASE_SERVER_URL = import.meta.env.VITE_BASE_SERVER_URL;
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [idToken, setIdToken] = useState(() => {
    // Restore token from localStorage on initial load
    return localStorage.getItem('idToken') || null;
  });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // app load pe check chal raha hai

  // Save idToken to localStorage whenever it changes
  useEffect(() => {
    if (idToken) {
      localStorage.setItem('idToken', idToken);
    } else {
      localStorage.removeItem('idToken');
    }
  }, [idToken]);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await axios.post(
          `${BASE_SERVER_URL}api/auth/refresh`,
          {},
          { withCredentials: true }
        );
        setIdToken(res.data.idToken);

        // Fetch user profile with refreshed token
        const meRes = await axios.get(`${BASE_SERVER_URL}api/auth/me`, {
          headers: { Authorization: `Bearer ${res.data.idToken}` },
        });
        setUser(meRes.data);
      } catch (err) {
        // If refresh fails, try to use the stored token from localStorage
        const storedToken = localStorage.getItem('idToken');
        if (storedToken) {
          try {
            const meRes = await axios.get(`${BASE_SERVER_URL}api/auth/me`, {
              headers: { Authorization: `Bearer ${storedToken}` },
            });
            setUser(meRes.data);
            setIdToken(storedToken);
          } catch (meError) {
            setIdToken(null);
            setUser(null);
            localStorage.removeItem('idToken');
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

  const isLoggedIn = !!idToken; 

  const logout = async () => {
    try {
      await axios.post(
        `${BASE_SERVER_URL}api/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error("Logout API failed:", err);
    } finally {
      setIdToken(null);
      setUser(null);
      localStorage.removeItem('idToken');
    }
  };
  return (
    <AuthContext.Provider
      value={{ idToken, setIdToken, user, setUser, loading, isLoggedIn, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);