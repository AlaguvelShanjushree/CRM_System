import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { apiGet, apiDelete, apiPut } from "../utils/api";
import "./CustomerDetails.css";

function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [filteredInteractions, setFilteredInteractions] = useState([]);
  const [error, setError] = useState("");

  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [editCustomerData, setEditCustomerData] = useState({});

  const [editingInteractionId, setEditingInteractionId] = useState(null);
  const [editInteractionData, setEditInteractionData] = useState({});

  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  // Get user role + token from localStorage
  const userRole = localStorage.getItem("role"); // ADMIN, ANALYST, SALESREP
  const token = localStorage.getItem("token");

  // Always declare hooks unconditionally
  useEffect(() => {
    if (!token) return; // only run if token exists

    apiGet(`/api/customers/${id}`)
      .then((data) => {
        setCustomer(data);
        setEditCustomerData(data);
      })
      .catch(() => setError("Customer not found"));

    apiGet(`/api/customers/${id}/interactions`)
      .then((data) => {
        setInteractions(data);
        setFilteredInteractions(data);
      })
      .catch(() => {});
  }, [id, token]);

  useEffect(() => {
    let filtered = interactions;
    if (statusFilter) filtered = filtered.filter((i) => i.status === statusFilter);
    if (typeFilter) filtered = filtered.filter((i) => i.interactionType === typeFilter);
    setFilteredInteractions(filtered);
  }, [statusFilter, typeFilter, interactions]);

  // Early return for protection (AFTER hooks are declared)
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Delete customer
  const handleDeleteCustomer = () => {
    if (userRole !== "ADMIN" && userRole !== "ANALYST") {
      alert("You do not have permission to delete this customer.");
      return;
    }

    if (window.confirm("Are you sure you want to delete this customer?")) {
      apiDelete(`/api/customers/${id}`)
        .then(() => {
          alert("Customer deleted successfully!");
          navigate("/customers");
        })
        .catch(() => alert("Failed to delete customer."));
    }
  };

  // Save customer edits
  const handleSaveCustomer = () => {
    if (userRole !== "ADMIN" && userRole !== "ANALYST") {
      alert("You do not have permission to update this customer.");
      return;
    }

    apiPut(`/api/customers/${id}`, editCustomerData)
      .then((updated) => {
        setCustomer(updated);
        setIsEditingCustomer(false);
      })
      .catch(() => alert("Failed to update customer."));
  };

  // Delete interaction
  const handleDeleteInteraction = (interactionId) => {
    if (userRole !== "ADMIN" && userRole !== "ANALYST") {
      alert("You do not have permission to delete this interaction.");
      return;
    }

    if (window.confirm("Are you sure you want to delete this interaction?")) {
      apiDelete(`/api/interactions/${interactionId}`)
        .then(() => {
          alert("Interaction deleted successfully!");
          setInteractions(interactions.filter((i) => i.id !== interactionId));
        })
        .catch(() => alert("Failed to delete interaction."));
    }
  };

  // Save interaction edits
  const handleSaveInteraction = (interactionId) => {
    if (userRole !== "ADMIN" && userRole !== "ANALYST") {
      alert("You do not have permission to update this interaction.");
      return;
    }

    apiPut(`/api/interactions/${interactionId}`, editInteractionData)
      .then((updated) => {
        setInteractions(
          interactions.map((i) => (i.id === interactionId ? updated : i))
        );
        setEditingInteractionId(null);
      })
      .catch(() => alert("Failed to update interaction."));
  };

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!customer) return <div className="loading">Loading customer details...</div>;

  return (
    <div className="customer-details-container">
      <h2 className="customer-details-title">Customer Details</h2>

      {/* Customer Edit Form */}
      {isEditingCustomer ? (
        <div className="customer-edit-form">
          <input
            type="text"
            value={editCustomerData.firstName}
            onChange={(e) =>
              setEditCustomerData({ ...editCustomerData, firstName: e.target.value })
            }
          />
          <input
            type="text"
            value={editCustomerData.lastName}
            onChange={(e) =>
              setEditCustomerData({ ...editCustomerData, lastName: e.target.value })
            }
          />
          <input
            type="email"
            value={editCustomerData.email}
            onChange={(e) =>
              setEditCustomerData({ ...editCustomerData, email: e.target.value })
            }
          />
          <input
            type="text"
            value={editCustomerData.phoneNumber}
            onChange={(e) =>
              setEditCustomerData({ ...editCustomerData, phoneNumber: e.target.value })
            }
          />
          <input
            type="text"
            value={editCustomerData.customerType}
            onChange={(e) =>
              setEditCustomerData({
                ...editCustomerData,
                customerType: e.target.value,
              })
            }
          />
          <button onClick={handleSaveCustomer}>Save</button>
          <button onClick={() => setIsEditingCustomer(false)}>Cancel</button>
        </div>
      ) : (
        <div className="customer-info">
          <p>
            <strong>Name:</strong> {customer.firstName} {customer.lastName}
          </p>
          <p>
            <strong>Email:</strong> {customer.email}
          </p>
          <p>
            <strong>Phone:</strong> {customer.phoneNumber}
          </p>
          <p>
            <strong>Customer Type:</strong> {customer.customerType}
          </p>

          {/* Role-based customer action buttons */}
          {(userRole === "ADMIN" ) && (
            <div className="customer-actions">
              <button className="edit-btn" onClick={() => setIsEditingCustomer(true)}>
                Edit Customer
              </button>
              <button className="delete-btn" onClick={handleDeleteCustomer}>
                Delete Customer
              </button>
            </div>
          )}
        </div>
      )}

      <h3>Interactions</h3>

      <div className="filter-section">
        <label>
          Filter by Status:{" "}
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </label>

        <label>
          Filter by Type:{" "}
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="">All</option>
            <option value="PURCHASE">PURCHASE</option>
            <option value="INQUIRY">INQUIRY</option>
            <option value="COMPLAINT">COMPLAINT</option>
            <option value="RETURN">RETURN</option>
          </select>
        </label>
      </div>

      {/* Interactions Table */}
      {filteredInteractions.length > 0 ? (
        <table className="interactions-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInteractions.map((i) =>
              editingInteractionId === i.id ? (
                <tr key={i.id}>
                  <td>
                    <input
                      type="text"
                      value={editInteractionData.interactionType}
                      onChange={(e) =>
                        setEditInteractionData({
                          ...editInteractionData,
                          interactionType: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editInteractionData.description}
                      onChange={(e) =>
                        setEditInteractionData({
                          ...editInteractionData,
                          description: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editInteractionData.status}
                      onChange={(e) =>
                        setEditInteractionData({
                          ...editInteractionData,
                          status: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td>
                    <button onClick={() => handleSaveInteraction(i.id)}>Save</button>
                    <button onClick={() => setEditingInteractionId(null)}>Cancel</button>
                  </td>
                </tr>
              ) : (
                <tr key={i.id}>
                  <td>{i.interactionType}</td>
                  <td>{i.description}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        i.status.toLowerCase() === "resolved"
                          ? "status-completed"
                          : i.status.toLowerCase() === "in_progress"
                          ? "status-pending"
                          : "status-default"
                      }`}
                    >
                      {i.status}
                    </span>
                  </td>
                  <td>
                    {(userRole === "ADMIN" ) && (
                      <>
                        <button
                          className="edit-btn"
                          onClick={() => {
                            setEditingInteractionId(i.id);
                            setEditInteractionData(i);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteInteraction(i.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      ) : (
        <p className="no-interactions">No interactions found for this customer.</p>
      )}
    </div>
  );
}

export default CustomerDetails;
