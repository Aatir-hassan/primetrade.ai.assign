

// import React, { useEffect, useState } from "react";
// import API from "../api";

// export default function Dashboard() {
//   const [profile, setProfile] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");
//   const [desc, setDesc] = useState("");
//   const [query, setQuery] = useState("");

//   const fetchProfile = async () => {
//     try {
//       const { data } = await API.get("/auth/profile");
//       setProfile(data);
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   const fetchTasks = async () => {
//     try {
//       const { data } = await API.get("/tasks");
//       setTasks(data);
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//     fetchTasks();
//   }, []);

//   const addTask = async (e) => {
//     e.preventDefault();
//     try {
//       const { data } = await API.post("/tasks", { title, description: desc });
//       setTasks((prev) => [data, ...prev]);
//       setTitle("");
//       setDesc("");
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   const remove = async (id) => {
//     if (!window.confirm("Delete task?")) return;
//     try {
//       await API.delete(`/tasks/${id}`);
//       setTasks((prev) => prev.filter((t) => t._id !== id));
//     } catch (e) {
//       console.error(e);
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     window.location.href = "/login";
//   };

//   const filtered = tasks.filter((t) =>
//     t.title.toLowerCase().includes(query.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
//           <p className="text-gray-600 mt-1">
//             {profile?.name} • {profile?.email}
//           </p>
//         </div>
//         <button
//           onClick={logout}
//           className="mt-4 md:mt-0 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Add Task Form */}
//       <section className="bg-white p-6 rounded-2xl shadow mb-6">
//         <h2 className="text-xl font-semibold mb-4 text-gray-700">
//           Add New Task
//         </h2>
//         <form onSubmit={addTask} className="space-y-4">
//           <input
//             required
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             placeholder="Task title"
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
//           />
//           <textarea
//             value={desc}
//             onChange={(e) => setDesc(e.target.value)}
//             placeholder="Description"
//             className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
//           />
//           <button
//             type="submit"
//             className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition"
//           >
//             Add Task
//           </button>
//         </form>
//       </section>

//       {/* Search */}
//       <section className="mb-6">
//         <input
//           placeholder="Search tasks..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
//         />
//       </section>

//       {/* Tasks List */}
//       <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {filtered.map((t) => (
//           <div
//             key={t._id}
//             className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
//           >
//             <div className="flex justify-between items-start">
//               <div>
//                 <h3 className="font-semibold text-gray-800 text-lg">
//                   {t.title}
//                 </h3>
//                 <p className="text-gray-600 mt-1">{t.description}</p>
//               </div>
//               <button
//                 onClick={() => remove(t._id)}
//                 className="text-red-600 font-semibold hover:text-red-800 transition"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// }


// frontend/src/pages/Dashboard.js
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, fetchTasks, addTask, updateTask, deleteTask } from '../api';
import { validateTask } from '../Utils/FormValidation';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [taskForm, setTaskForm] = useState({ title: '', description: '', completed: false });
  const [taskError, setTaskError] = useState({});
  const [isEditing, setIsEditing] = useState(null); // Stores task ID being edited

  // Fetching profile and tasks
  const loadData = useCallback(async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, tasksRes] = await Promise.all([getProfile(), fetchTasks(search)]);
      setProfile(profileRes.data);
      setTasks(tasksRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Handle CRUD operations
  const handleTaskFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTaskForm({
      ...taskForm,
      [name]: type === 'checkbox' ? checked : value,
    });
    setTaskError({ ...taskError, [name]: null });
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    const errors = validateTask(taskForm);

    if (Object.keys(errors).length > 0) {
      setTaskError(errors);
      return;
    }
    
    setLoading(true);
    try {
        await addTask(taskForm);
        setTaskForm({ title: '', description: '', completed: false });
        await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
        setLoading(false);
    }
  };

  const handleEditClick = (task) => {
    setIsEditing(task._id);
    setTaskForm({ 
        title: task.title, 
        description: task.description || '', 
        completed: task.completed 
    });
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    const errors = validateTask(taskForm);

    if (Object.keys(errors).length > 0) {
      setTaskError(errors);
      return;
    }
    
    setLoading(true);
    try {
      await updateTask(isEditing, taskForm);
      setIsEditing(null);
      setTaskForm({ title: '', description: '', completed: false });
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    } finally {
      setLoading(false);
    }
  };
  
  const toggleTaskCompleted = async (task) => {
    setLoading(true);
    try {
      await updateTask(task._id, { completed: !task.completed });
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task status');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      try {
        await deleteTask(id);
        await loadData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete task');
      } finally {
        setLoading(false);
      }
    }
  };

  // Handle Search/Filter
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData(searchQuery);
  }


  return (
    <div className="space-y-8">
      {/* Header and Profile */}
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md">
        <div className="text-gray-800">
          <h2 className="text-xl font-bold">
            Welcome, {profile ? profile.name : 'User'}!
          </h2>
          <p className="text-sm text-gray-500">
            {profile ? profile.email : 'Loading profile...'}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-200"
        >
          Logout
        </button>
      </div>
      
      {/* Error Message Display */}
      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg text-center">
          {error}
        </div>
      )}

      {/* Task Creation / Editing Form */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-2xl font-semibold text-indigo-600 mb-4">
          {isEditing ? 'Edit Task' : 'Add New Task'}
        </h3>
        <form onSubmit={isEditing ? handleUpdateTask : handleCreateTask} className="space-y-4">
          <div>
            <input
              type="text"
              name="title"
              value={taskForm.title}
              onChange={handleTaskFormChange}
              placeholder="Task Title (Required)"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${taskError.title ? 'border-red-500' : 'border-gray-300'}`}
              disabled={loading}
            />
            {taskError.title && <p className="text-xs text-red-500 mt-1">{taskError.title}</p>}
          </div>
          <div>
            <textarea
              name="description"
              value={taskForm.description}
              onChange={handleTaskFormChange}
              placeholder="Task Description (Optional)"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              disabled={loading}
            ></textarea>
          </div>

          {isEditing && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="completed"
                name="completed"
                checked={taskForm.completed}
                onChange={handleTaskFormChange}
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                disabled={loading}
              />
              <label htmlFor="completed" className="text-sm font-medium text-gray-700">
                Mark as Completed
              </label>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50 font-semibold"
              disabled={loading}
            >
              {loading ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Task' : 'Add Task')}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                    setIsEditing(null);
                    setTaskForm({ title: '', description: '', completed: false });
                }}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition duration-200 font-semibold"
                disabled={loading}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Search and Filter UI */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Your Tasks</h3>
        <form onSubmit={handleSearchSubmit} className="flex space-x-2 mb-4">
            <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search tasks by title or description..."
                className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            <button
                type="submit"
                className="bg-indigo-500 text-white py-2 px-4 rounded-lg hover:bg-indigo-600 transition duration-200 disabled:opacity-50"
                disabled={loading}
            >
                Search
            </button>
            <button
                type="button"
                onClick={() => loadData()}
                className="bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition duration-200 disabled:opacity-50"
                disabled={loading}
            >
                Clear
            </button>
        </form>
        
        {/* Task List */}
        {loading && <p className="text-center text-indigo-500">Loading tasks...</p>}
        
        {!loading && tasks.length === 0 && (
          <p className="text-center text-gray-500">
            {searchQuery ? 'No tasks found matching your search.' : 'You have no tasks yet. Add one above!'}
          </p>
        )}

        <ul className="space-y-3">
          {tasks.map((task) => (
            <li 
              key={task._id} 
              className={`p-4 rounded-lg shadow-sm flex justify-between items-center transition duration-150 ease-in-out ${task.completed ? 'bg-green-50' : 'bg-gray-50'}`}
            >
              <div className={`flex-1 min-w-0 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                <h4 className="text-lg font-semibold truncate">
                    {task.title}
                </h4>
                <p className="text-sm text-gray-500 truncate mt-1">
                    {task.description}
                </p>
              </div>
              <div className="flex space-x-2 ml-4">
                {/* Toggle Complete Button */}
                <button
                  onClick={() => toggleTaskCompleted(task)}
                  className={`py-1 px-3 text-white text-xs font-medium rounded-full transition-colors ${task.completed ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}
                  title={task.completed ? "Mark as Incomplete" : "Mark as Complete"}
                  disabled={loading}
                >
                  {task.completed ? 'Incomplete' : 'Complete'}
                </button>
                
                {/* Edit Button */}
                <button
                  onClick={() => handleEditClick(task)}
                  className="bg-blue-500 text-white py-1 px-3 text-xs font-medium rounded-full hover:bg-blue-600 transition-colors"
                  disabled={loading}
                >
                  Edit
                </button>
                
                {/* Delete Button */}
                <button
                  onClick={() => handleDeleteTask(task._id)}
                  className="bg-red-500 text-white py-1 px-3 text-xs font-medium rounded-full hover:bg-red-600 transition-colors"
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
