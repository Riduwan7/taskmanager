import { useState } from 'react';
import API from '../api/api.js';
import { toast } from 'react-toastify';
import { X, PlusCircle } from 'lucide-react';

const TaskModal = ({ close, refresh }) => {
    const [task, setTask] = useState({ title: '', description: '', status: 'Pending' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/tasks', task);
            toast.success("Task created!");
            refresh();
            close();
        } catch (err) { 
            toast.error("Creation failed"); 
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <div className="bg-[#111827] w-full max-w-md md:max-w-lg rounded-2xl shadow-2xl border border-gray-800 transform transition-all animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center p-6 border-b border-gray-800">
                    <div className="flex items-center gap-2">
                        <PlusCircle className="text-blue-500" size={25} />
                        <h2 className="text-xl font-bold text-white">New Task</h2>
                    </div>
                    <button  onClick={close}  className="text-gray-500 hover:text-white hover:bg-gray-800 p-1.5 rounded-lg transition-colors" >
                        <X size={25} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Task Title</label>
                        <input  className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-600" 
                            placeholder="What needs to be done?" required autoFocus onChange={(e) => setTask({...task, title: e.target.value})}  />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Description (Optional)</label>
                        <textarea  className="w-full p-3 bg-[#1F2937] border border-gray-700 rounded-xl text-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-32 resize-none placeholder:text-gray-600"
                            placeholder="Add some details about this task..." onChange={(e) => setTask({...task, description: e.target.value})}  />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button  type="button" onClick={close}
                            className="flex-1 order-2 sm:order-1 px-4 py-3 bg-transparent border border-gray-700 text-gray-300 font-semibold rounded-xl hover:bg-gray-800 transition-colors" >
                            Cancel
                        </button>
                        <button  type="submit" className="flex-1 order-1 sm:order-2 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-900/20 active:scale-[0.98] transition-all" >
                            Create Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;