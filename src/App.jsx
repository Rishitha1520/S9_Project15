import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./login";
import AdminId from "./AdminId";
import UserId from "./UserId";
import "./App.css";


function App() {

  const [role, setRole] = useState(localStorage.getItem("role"));

  return (
    <Router>
      <Routes>

        {/* Login Page */}
        <Route 
          path="/" 
          element={<Login setRole={setRole} />} 
        />

        {/* Admin Route */}
        <Route 
          path="/admin" 
          element={role === "admin" ? <AdminId /> : <Navigate to="/" />} 
        />

        {/* User Route */}
        <Route 
          path="/user" 
          element={role === "user" ? <UserId /> : <Navigate to="/" />} 
        />

      </Routes>
    </Router>
  );
}

export default App;