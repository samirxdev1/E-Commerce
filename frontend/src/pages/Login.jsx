import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import loginUser from "../api/login";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setIdToken, setUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const message = location.state?.message;

    if (message) {
      toast.success(message);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.state, navigate]);

  const getErrorMessage = (data) => {
    if (!data) return null;
    
    if (Array.isArray(data)) {
      return data[0]?.error || data[0]?.message || data[0];
    }
    return data?.error || data?.message || data?.errors?.[0] || JSON.stringify(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser({ email, password });

      // Token aur user data context me save kar rahe hain
      setIdToken(data.idToken);
      setUser(data.user);

      navigate("/profile", { state: { message: "Login Successful" } });
    } catch (error) {
      console.error("Error logging in:", error.response?.data || error.message);
      const errorMessage = getErrorMessage(error.response?.data) || error.message || "Login failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-300">
        <form
          onSubmit={handleSubmit}
          className="bg-white text-gray-500 w-full max-w-[340px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Login
          </h2>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            className="w-full border mt-1 bg-indigo-500/10 mb-2 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500"
            type="email"
            placeholder="Email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            className="w-full border mt-1 bg-indigo-500/10 mb-10 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500"
            type="password"
            placeholder="Password"
            required
          />

          <button
            type="submit"
            className="w-full mb-3 bg-black hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium"
          >
            Login
          </button>

          <p className="text-center mt-4">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-500 underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;