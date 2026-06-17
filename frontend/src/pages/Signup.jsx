import React, { useState } from 'react'
import registerUser from '../api/register';
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';


const Signup = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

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
            const data = await registerUser({
              email,
              password,
              name: username
            });

            // Check if response contains error
            const errorMessage = getErrorMessage(data);
            if (errorMessage && data?.error) {
                toast.error(errorMessage);
                return;
            }

            navigate("/login", {
              state: { message: "Registration Successfully" }
            });

        } catch (error) {
            console.error('Error registering user:', error.response?.data || error.message);
            const errorMessage = getErrorMessage(error.response?.data) || error.message || 'Registration failed. Please try again.';
            toast.error(errorMessage);
        }
    };

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-300">
             <form onSubmit={handleSubmit} className="bg-white text-gray-500 w-full max-w-[340px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
                 <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
            
                 <input value={username} onChange={(e)=>{ setUsername(e.target.value) }} id="username" className="w-full border mt-1 bg-indigo-500/10 mb-2 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="text" placeholder="Username" required />
                 <input value={email} onChange={(e)=>{ setEmail(e.target.value) }} id="email" className="w-full border mt-1 bg-indigo-500/10 mb-2 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="email" placeholder="Email" required />
                <input value={password} onChange={(e)=>{ setPassword(e.target.value) }} id="password" className="w-full border mt-1 bg-indigo-500/10 mb-10 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="password" placeholder="Password" required />
            
                 <button type="submit" className="w-full mb-3 bg-black hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">Create Account</button>
                
                 <p className="text-center mt-4">Already have an account? <Link to="/login" className="text-blue-500 underline">Login</Link></p>
            </form>
         </div>
    </>
  )
}

export default Signup


// export default function Example() {
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-300">
//             <form className="bg-white text-gray-500 w-full max-w-[340px] mx-4 md:p-6 p-4 py-8 text-left text-sm rounded-lg shadow-[0px_0px_10px_0px] shadow-black/10">
//                 <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
            
//                 <input id="username" className="w-full border mt-1 bg-indigo-500/10 mb-2 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="text" placeholder="Username" required />
//                 <input id="email" className="w-full border mt-1 bg-indigo-500/10 mb-2 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="email" placeholder="Email" required />
//                 <input id="password" className="w-full border mt-1 bg-indigo-500/10 mb-10 border-gray-400 outline-none rounded py-2.5 px-3 placeholder-gray-500" type="password" placeholder="Password" required />
            
//                 <button className="w-full mb-3 bg-black hover:bg-indigo-600 transition-all active:scale-95 py-2.5 rounded text-white font-medium">Create Account</button>
                
//                 <p className="text-center mt-4">Already have an account? <a href="#" className="text-blue-500 underline">Login</a></p>
//             </form>
//         </div>
//     );
// };
