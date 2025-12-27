import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import API from '../api/api.js';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Lock, Mail } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/auth/login', { email, password });
            login(data);        
            toast.success("Login Successful!");
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || "Invalid Email or Password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B1120] px-4 py-6">
            <div className="bg-[#111827] border border-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md md:max-w-lg lg:max-w-xl transition-all duration-300">               
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Welcome Back</h2>
                    <p className="text-gray-400 mt-2 text-sm md:text-base">Login to manage your tasks</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input  type="email"  placeholder="name@company.com" 
                                className="w-full pl-10 pr-4 py-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition placeholder:text-gray-500" 
                                onChange={(e) => setEmail(e.target.value)}  required  />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2 ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                            <input  type="password"  placeholder="••••••••" 
                                className="w-full pl-10 pr-4 py-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition placeholder:text-gray-500" 
                                onChange={(e) => setPassword(e.target.value)}   required  />
                        </div>
                    </div>

                    <button  type="submit"  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95 mt-2" >
                        Login
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    New here?  
                    <Link to="/register" className="text-blue-500 font-semibold hover:text-blue-400 hover:underline ml-1">
                        Create an account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;