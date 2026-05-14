import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./AddInteractionForm.css";

function AddInteractionForm({ customerId: propCustomerId }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Pre-fill customerId if coming from registration page
  const [customerId, setCustomerId] = useState(
    propCustomerId || (location.state && location.state.customerId) || ""
  );

  const [interactionData, setInteractionData] = useState({
    customerId: customerId,
    interactionType: "",
    description: "",
    status: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      navigate("/login");
    } else if (role === "SALE_REP" || role === "ADMIN" || role === "ANALYST") {
      setAuthorized(true);
    } else {
      setAuthorized(false);
    }
  }, [navigate]);

  const handleChange = (e) => {
    setInteractionData({
      ...interactionData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (
      !interactionData.customerId ||
      !interactionData.interactionType ||
      !interactionData.description ||
      !interactionData.status
    ) {
      setError("All fields are required");
      return;
    }

    try {
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:9092/api/interactions",
        interactionData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Interaction logged successfully.");
      setInteractionData({
        customerId: customerId,
        interactionType: "",
        description: "",
        status: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to log interaction"
      );
    }
  };

  if (!authorized) {
    return (
      <div className="interaction-page">
        <h1 className="interaction-page-title">Access Denied</h1>
        <p className="text-red-500">
          You are not authorized to log interactions.
        </p>
      </div>
    );
  }

  return (
    <div className="interaction-page">
      <h1 className="interaction-page-title">Add Customer Interaction</h1>

      <div className="interaction-banner">
        <h1>
          Log Your <span className="highlight">Customer Interactions</span>
        </h1>
        <p>
          Track every call, complaint, or inquiry in one place. <br />
          Improve your customer service and build stronger relationships.
        </p>
      </div>

      <div className="interaction-form-container">
        <h2>Log Interaction</h2>

        {!customerId && (
          <input
            type="number"
            name="customerId"
            placeholder="Customer ID"
            value={interactionData.customerId}
            onChange={handleChange}
          />
        )}

        <select
          name="interactionType"
          value={interactionData.interactionType}
          onChange={handleChange}
        >
          <option value="">Select Interaction Type</option>
          <option value="RETURN">RETURN</option>
          <option value="PURCHASE">PURCHASE</option>
          <option value="COMPLAINT">COMPLAINT</option>
          <option value="INQUIRY">INQUIRY</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={interactionData.description}
          onChange={handleChange}
        />

        <select
          name="status"
          value={interactionData.status}
          onChange={handleChange}
        >
          <option value="">Select Status</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="RESOLVED">RESOLVED</option>
          <option value="CLOSED">CLOSED</option>
        </select>

        <button className="btn-submit" onClick={handleSubmit}>
          Submit Interaction
        </button>

        <div className="customer-list-button-container">
          <button
            className="btn-customer-list"
            onClick={() => navigate("/customers")}
          >
            Go to Customer List
          </button>
        </div>

        {success && <div className="success-msg">{success}</div>}
        {error && <div className="error-msg">{error}</div>}
      </div>
    </div>
  );
}

export default AddInteractionForm;
