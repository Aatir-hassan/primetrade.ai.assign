


import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./Components/ProtectedRoute";
import "./App.css"; // Assuming this imports tailwind styles

function App() {
  // IMPORTANT: The <Router> component is removed from here because it is already
  // included in frontend/src/index.js, resolving the "render a <Router> inside another <Router>" error.
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Container for the main application header/title */}
      <header className="w-full bg-white shadow-md">
        <div className="container mx-auto max-w-5xl p-4">
          <h1 className="text-4xl font-extrabold text-indigo-600 text-center">
            Task Management System
          </h1>
        </div>
      </header>

      {/* Main content area - designed for a clean, centered layout */}
      <main className="flex-grow w-full flex justify-center items-start pt-8 pb-8">
        {/* Responsive Content Wrapper (Replaced max-w-4xl) 
           - max-w-sm on mobile (small cards for forms)
           - max-w-lg on larger screens for the dashboard
           - Added rounded corners and shadow for professional look
        */}
        <div className="w-full max-w-lg md:max-w-xl lg:max-w-4xl   shadow-xl rounded-xl">
          <Routes>
            {/* Redirect root to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Route */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Fallback Route for 404s */}
            <Route
              path="*"
              element={
                <h2 className="text-2xl font-bold text-center text-red-600 p-12">
                  404 | Page Not Found
                </h2>
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;

