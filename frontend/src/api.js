

// // frontend/src/api.js
// import axios from "axios";

// // Determine the base URL for the API
// const baseURL = process.env.NODE_ENV === 'production'
//   ? '/api' // Relative path for production (assuming deployed on the same host)
//   : 'http://localhost:5000/api'; // Absolute path for development

// const api = axios.create({
//   baseURL: baseURL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Request interceptor to attach JWT token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers["Authorization"] = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor for error handling and token expiration
// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     const originalRequest = error.config;
//     // Check for 401 Unauthorized errors (common for expired tokens)
//     if (error.response.status === 401 && !originalRequest._retry) {
//       // Simple redirect for demonstration. In a real app, you might refresh the token.
//       localStorage.removeItem("token");
//       window.location.href = "/login";
//       return Promise.reject(error);
//     }
//     return Promise.reject(error);
//   }
// );


// // --- API Call Functions ---

// // Authentication Calls
// export const signup = (formData) => api.post("/auth/signup", formData);
// export const login = (formData) => api.post("/auth/login", formData);
// export const getProfile = () => api.get("/auth/profile");
// export const updateProfile = (formData) => api.put("/auth/profile", formData);

// // Task CRUD Calls
// export const fetchTasks = (search = '') => {
//     const query = search ? `?search=${encodeURIComponent(search)}` : '';
//     return api.get(`/tasks${query}`);
// }
// export const addTask = (taskData) => api.post("/tasks", taskData);
// export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);
// export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// export default api;



import axios from "axios";

// Use environment variable for backend base URL
const baseURL = process.env.REACT_APP_API_BASE;

const api = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// JWT interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      localStorage.removeItem("token");
      window.location.href = "/login";
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const signup = (formData) => api.post("/auth/signup", formData);
export const login = (formData) => api.post("/auth/login", formData);
export const getProfile = () => api.get("/auth/profile");
export const updateProfile = (formData) => api.put("/auth/profile", formData);

// Task CRUD API calls
export const fetchTasks = (search = "") => {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return api.get(`/tasks${query}`);
};
export const addTask = (taskData) => api.post("/tasks", taskData);
export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;
