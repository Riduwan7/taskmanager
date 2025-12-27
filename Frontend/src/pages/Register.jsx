import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/api.js';

const Register = () => {
    const [formData, setFormData] = useState({ name: '',email: '',password: '',confirmPassword: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match!");
        }

        try {
            await API.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            toast.success("Registration successful! Please login.");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0B1120] p-4">
            <form  onSubmit={handleSubmit}  className="w-full max-w-md bg-[#111827] p-8 rounded-2xl shadow-2xl border border-gray-800" >
                <h2 className="text-3xl font-bold mb-2 text-center text-white">Create Account</h2>
                <p className="text-gray-400 text-center mb-8 text-sm">
                    Join Task Manager Pro to start organizing your life efficiently.
                </p>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-300 block mb-1">Username</label>
                        <input  type="text"  placeholder="Enter username" 
                            className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 transition" 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}  required  />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-300 block mb-1">Email Address</label>
                        <input  type="email"  placeholder="Enter email" 
                            className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 transition" 
                            onChange={(e) => setFormData({...formData, email: e.target.value})}  required  />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-300 block mb-1">Password</label>
                        <input  type="password"  placeholder="Create password" 
                            className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 transition" 
                            onChange={(e) => setFormData({...formData, password: e.target.value})}  required  />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-300 block mb-1">Confirm Password</label>
                        <input  type="password"  placeholder="Confirm password" 
                            className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 transition" 
                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}  required  />
                    </div>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition mt-8 shadow-lg shadow-blue-900/20" >
                    Create Account
                </button>

                <p className="mt-6 text-center text-gray-400 text-sm">
                    Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Log In</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;