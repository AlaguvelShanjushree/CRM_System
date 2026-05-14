import React, { useEffect, useState } from "react";
import { apiGet } from "../utils/api";
import { useNavigate, Navigate } from "react-router-dom";
import "./CustomerList.css";

function CustomerList() {
  const [customers, setCustomers] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  // Get role + token from localStorage
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // ADMIN, ANALYST, SALESREP

  // Always call hooks at the top (not conditionally)
  useEffect(() => {
    if (!token) return; // only run API calls if token exists

    apiGet("/api/customers")
      .then((data) => setCustomers(data))
      .catch(() => setCustomers([]));
  }, [token]);

  // Redirect to login if no token (after hooks)
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Search + filter customers
  const filteredCustomers =
    customers?.filter(
      (c) =>
        c.id.toString().includes(searchTerm) ||
        c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="customer-list-container">
      <h2 className="customer-list-title">Customer List</h2>
      <p className="customer-list-intro">
        Welcome! Below is the list of all registered customers. 
        You can view details of each customer by clicking the button.
      </p>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by ID, name, or email..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Loading / Empty States */}
      {customers === null ? (
        <div className="loading" data-testid="loading">Loading customers...</div>
      ) : filteredCustomers.length === 0 ? (
        <div className="empty-message" data-testid="empty-msg">No customers found</div>
      ) : (
        <table className="customer-table" data-testid="customer-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.firstName} {c.lastName}</td>
                <td>{c.email}</td>
                <td>{c.phoneNumber}</td>
                <td>{c.customerType}</td>
                <td>
                  {/* Role-based action buttons */}
                  <button
                    className="view-details-btn"
                    data-testid={`view-details-${c.id}`}
                    onClick={() => navigate(`/customers/${c.id}`)}
                  >
                    View Details
                  </button>

                  {/* {(userRole === "ADMIN" || userRole === "ANALYST") && (
                    <button
                      className="manage-btn"
                      data-testid={`manage-${c.id}`}
                      onClick={() => navigate(`/customers/${c.id}?edit=true`)}
                    >
                      Manage
                    </button>
                  )} */}
                  {userRole === "SALESREP" &&  (
                    <span className="restricted-msg"> View Only</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CustomerList;
