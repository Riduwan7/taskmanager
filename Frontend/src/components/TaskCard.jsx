import API from '../api/api.js';
import { Trash2, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';

const TaskCard = ({ task, refresh }) => {
    const handleDelete = async () => {
        if (!window.confirm("Delete this task?")) return;
        try {
            await API.delete(`/tasks/${task._id}`);
            toast.success("Task deleted");
            refresh();
        } catch (err) { 
            toast.error("Delete failed"); 
        }
    };

    const updateStatus = async (newStatus) => {
        try {
            await API.put(`/tasks/${task._id}`, { status: newStatus });
            refresh();
        } catch (err) { 
            toast.error("Update failed"); 
        }
    };

    const statusStyles = {
        'Pending': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
        'In Progress': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
        'Completed': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
    };

    return (
        <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gray-700 hover:bg-[#161f30] transition-all duration-300 group shadow-lg">          
            <div className="flex-1">
                <div className="flex items-center flex-wrap gap-3 mb-2">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-lg border ${statusStyles[task.status]}`}>
                        {task.status}
                    </span>
                    
                    <h3 className={`text-base md:text-lg font-semibold transition-all ${
                        task.status === 'Completed' ? 'line-through text-gray-500' : 'text-gray-100'
                    }`}>
                        {task.title}
                    </h3>
                </div>

                <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-2 md:line-clamp-none">
                    {task.description}
                </p>

                <div className="flex items-center text-gray-500 text-xs gap-4">
                    <span className="flex items-center gap-1.5 bg-gray-800/50 px-2 py-1 rounded-md">
                        <Calendar size={14} className="text-blue-500"/> 
                        {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 border-t border-gray-800 md:border-t-0 pt-4 md:pt-0">
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <select  value={task.status}  onChange={(e) => updateStatus(e.target.value)}
                        className="flex-1 md:flex-none text-xs font-semibold bg-[#1F2937] border border-gray-700 text-gray-300 rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer transition-all" >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <button  onClick={handleDelete}  className="p-2.5 text-gray-500 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                        title="Delete Task" 
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;