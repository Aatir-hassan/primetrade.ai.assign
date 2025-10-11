// import React from "react";
// import { Routes, Route, Link } from "react-router-dom";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
// import ProtectedRoute from "./Components/ProtectedRoute";

// export default function App() {
//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Navbar */}
//       <nav className="bg-gradient-to-r from-sky-600 to-emerald-600 shadow-md p-4">
//         <div className="max-w-6xl mx-auto flex justify-between items-center">
//           <Link to="/" className="text-white font-bold text-lg tracking-wide">
//             NoteNest
//           </Link>
//           <div className="space-x-4">
//             <Link
//               to="/login"
//               className="text-white/90 hover:text-white font-medium transition"
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               className="px-3 py-1 bg-white text-sky-600 rounded-md hover:bg-gray-100 font-medium transition"
//             >
//               Signup
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main className="flex-1">
//         <Routes>
//           {/* Home Page */}
//           <Route
//             path="/"
//             element={
//               <div className="flex flex-col items-center justify-center text-center py-20 px-6">
//                 <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
//                   Welcome to <span className="text-sky-600">NoteNestApp</span>
//                 </h1>
//                 <p className="text-slate-600 max-w-xl mb-8">
//                   Manage your tasks, boost your productivity, and stay organized
//                   — all in one simple and powerful app.
//                 </p>
//                 <div className="space-x-4">
//                   <Link
//                     to="/login"
//                     className="px-6 py-2 bg-sky-600 text-white rounded-md shadow hover:bg-sky-700 transition"
//                   >
//                     Login
//                   </Link>
//                   <Link
//                     to="/signup"
//                     className="px-6 py-2 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-700 transition"
//                   >
//                     Signup
//                   </Link>
//                 </div>
//               </div>
//             }
//           />

//           {/* Other Pages */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </main>
//     </div>
//   );
// }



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

