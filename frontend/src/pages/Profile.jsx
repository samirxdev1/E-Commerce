import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from "react-toastify";
import { useAuth } from '../context/AuthContext';

const Profile = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, loading, logout } = useAuth();

   const handleLogout = async () => {
    await logout();
    navigate("/login", { state: { message: "Logout Successfuly" } });
  };

    useEffect(() => {
        const message = location.state?.message;
    
        if (message) {
          toast.success(message);
          navigate(location.pathname, { replace: true, state: {} });
        }
      }, [location.pathname, location.state, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="bg-white text-gray-500 w-full max-w-[400px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Profile Page</h2>
        {loading ? (
          <p className="text-center">Loading profile...</p>
        ) : user ? (
          <div>
            <p className="mb-4"><span className="font-semibold">Name:</span> {user.name || 'N/A'}</p>
            <p className="mb-4"><span className="font-semibold">Email:</span> {user.email || 'N/A'}</p>
            <p className="text-center text-green-600 font-semibold mt-6">Welcome to your profile! You are logged in.</p>
            <button
              onClick={handleLogout}
              className="mt-6 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Logout
            </button>
          </div>
        ) : (
          <p className="text-center">Welcome to your profile! This page is protected and only accessible to logged-in users.</p>
        )}
      </div>
    </div>
  )
}

export default Profile