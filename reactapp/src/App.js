import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import "./App.css";

import LandingPage from "./components/LandingPage";
import AddInteractionForm from "./components/AddInteractionForm";
import CustomerList from "./components/CustomerList";
import CustomerDetails from "./components/CustomerDetails";
import CustomerRegistrationForm from "./components/CustomerRegistrationForm";
import LoginForm from "./components/LoginForm";

function AdminDashboard() {
  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <p>Manage users, customers, and system settings.</p>
    </div>
  );
}

function SalesDashboard() {
  return (
    <div className="dashboard">
      <h2>Sales Rep Dashboard</h2>
      <p>Track customers, register new leads, and log interactions.</p>
    </div>
  );
}

function AnalystDashboard() {
  return (
    <div className="dashboard">
      <h2>Analyst Dashboard</h2>
      <p>View analytics, customer data, and generate reports.</p>

      
    </div>
  );
}

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">CRM</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/register">Register Customer</Link></li>
        <li><Link to="/add-interaction">Add Interaction</Link></li>
        
        {role === "ADMIN" && <li><Link to="/admin">Admin Dashboard</Link></li>}
        {role === "SALE_REP" && <li><Link to="/sales">Sales Dashboard</Link></li>}
        {role === "ANALYST" && <li><Link to="/analytics">Analyst Dashboard</Link></li>}
      </ul>
      <div className="nav-actions">
        {!token ? (
          <button className="btn-login" onClick={() => navigate("/login")}>
            Login
          </button>
        ) : (
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

function ProtectedRoute({ children, roleRequired }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && role !== roleRequired) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route path="/login" element={<LoginForm />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/register" element={<CustomerRegistrationForm />} />
            <Route path="/customers/:id" element={<CustomerDetails />} />
            <Route path="/add-interaction" element={<AddInteractionForm />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute roleRequired="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sales"
              element={
                <ProtectedRoute roleRequired="SALE_REP">
                  <SalesDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute roleRequired="ANALYST">
                  <AnalystDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
