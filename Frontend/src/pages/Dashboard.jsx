import { useEffect, useState, useContext } from 'react';
import API from '../api/api.js';
import { AuthContext } from '../context/AuthContext.jsx';
import TaskCard from '../components/TaskCard.jsx';
import TaskModal from "../components/TaskModel.jsx"
import { toast } from 'react-toastify';
import { LogOut, Plus, Search } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { logout, user } = useContext(AuthContext);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get(`/tasks?search=${search}&status=${status}&page=${page}`);
            setTasks(data.tasks);
            setTotalPages(data.totalPages);
        } catch (err) {
            toast.error("Failed to fetch tasks");
        }
    };

    useEffect(() => { fetchTasks(); }, [search, status, page]);

    return (
        <div className="min-h-screen bg-[#0B1120] text-white font-sans">
            <nav className="bg-[#111827] border-b border-gray-800 px-4 md:px-8 lg:px-12 py-4 flex justify-between items-center sticky top-0 z-10">
                <h1 className="text-xl md:text-3xl font-bold text-white">TaskPro</h1>
                <div className="flex items-center gap-3 md:gap-6">
                    <span className="text-gray-300 hidden sm:block font-medium">Hi, {user?.name}</span>
                    <button onClick={logout}  className="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold transition-colors text-sm md:text-base" >
                        <LogOut size={25}/> <span className="hidden xs:inline">Logout</span>
                    </button>
                </div>
            </nav>

            <main className="max-w-screen-sm md:max-w-3xl lg:max-w-5xl mx-auto p-4 md:p-6 lg:p-8"> 
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="relative flex-1 w-full md:max-w-md group">
                        <Search className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                        <input 
                            className="w-full pl-10 pr-4 py-3 bg-[#111827] border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder:text-gray-500" 
                            placeholder="Search tasks..." 
                            onChange={(e) => setSearch(e.target.value)} 
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <select 
                            className="flex-1 md:flex-none bg-[#111827] border border-gray-700 text-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer" 
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>                     
                        <button  onClick={() => setIsModalOpen(true)} 
                            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-blue-900/20 font-bold" >
                            <Plus size={20}/> <span className="hidden sm:inline">New Task</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {tasks.length > 0 ? (
                        tasks.map(t => <TaskCard key={t._id} task={t} refresh={fetchTasks} />)
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 bg-[#111827] rounded-2xl border border-dashed border-gray-700">
                            <p className="text-gray-500 text-lg">No tasks found.</p>
                        </div>
                    )}
                </div>

                <div className="flex justify-center mt-10 gap-2 md:gap-3">
                    {[...Array(totalPages)].map((_, i) => (
                        <button  key={i}  onClick={() => setPage(i + 1)} 
                            className={`w-10 h-10 md:w-12 md:h-12 rounded-xl font-bold transition-all border ${
                                page === i + 1 
                                ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-900/20' 
                                : 'bg-[#111827] text-gray-400 border-gray-700 hover:border-gray-500 hover:bg-gray-800'
                            }`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </main>

            {isModalOpen && <TaskModal close={() => setIsModalOpen(false)} refresh={fetchTasks} />}
        </div>
    );
};

export default Dashboard;