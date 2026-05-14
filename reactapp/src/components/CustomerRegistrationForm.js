import React, { useState } from "react";
import { apiPost } from "../utils/api";
import { useNavigate, Navigate } from "react-router-dom";
import "./CustomerRegistrationForm.css";

function CustomerRegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    customerType: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");
  const [newCustomerId, setNewCustomerId] = useState(null);
  const navigate = useNavigate();

  // Get token and role from localStorage
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // ADMIN, ANALYST, SALESREP

  // Redirect to login if not authenticated
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Block SALESREP from accessing registration
  if (userRole === "SALESREP") {
    return (
      <div className="restricted-container">
        <h2> Access Denied</h2>
        <p>You do not have permission to register new customers.</p>
      </div>
    );
  }

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name required";
    if (!formData.lastName) newErrors.lastName = "Last name required";
    if (!formData.email) newErrors.email = "Email required";
    if (!formData.phoneNumber) newErrors.phoneNumber = "Phone number required";
    if (!formData.customerType) newErrors.customerType = "Customer type required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      setApiError("");
      setSuccess("");
      const saved = await apiPost("/api/customers", formData);
      setSuccess("Customer registered successfully.");
      setNewCustomerId(saved.id);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        customerType: "",
      });
      setErrors({});
    } catch (err) {
      setApiError(err.message || "Failed to register customer");
    }
  };

  return (
    <div className="page-container">

      {/* Promo Banner Section */}
      <div className="promo-banner second-banner">
        <h1 className="second-title">
          INDIA'S <span className="highlight-blue">FAVORITE CRM</span>
        </h1>
        <h2 className="second-subtitle">for accelerated business growth</h2>
        <p className="second-desc">
          Zoho CRM helps 250,000+ businesses run their day-to-day operations better. 
          Close more deals, build lasting customer relationships and grow your business effortlessly.
        </p>
      </div>

      <div className="promo-banner">
        <h2>Moving from spreadsheets?</h2>
        <h2>Looking for a simpler option to get started?</h2>
        <h1 className="promo-title">Try Our CRM Solution</h1>
        <p>
          Tailor-made with minimal yet effective features, our CRM is the perfect choice 
          for small and growing businesses.
        </p>
        <button className="btn-promo">REGISTER FOR FREE</button>
        <p className="promo-sub">15-day free trial | No credit card needed</p>
        <div className="promo-features">
          <ul>
            <li>✔ Contact management</li>
            <li>✔ Sales management</li>
            <li>✔ WhatsApp, Email & Phone integration</li>
            <li>✔ Easy automation</li>
            <li>✔ Follow-ups & tasks management</li>
            <li>✔ Highly-rated mobile apps</li>
          </ul>
        </div>
      </div>
       
      <div className="promo-banner third-banner">
        <h1 className="third-title">Start selling smarter, better and faster</h1>
        <p className="third-desc">
          Empower your sales team with powerful tools and insights. 
          Automate repetitive tasks, track customer interactions, 
          and focus on building relationships that drive growth.
        </p>
      </div>

      {/* Registration Form */}
      <div className="banner">
        <h1>
          REGISTER YOUR <span className="highlight">CUSTOMER</span>
        </h1>
        <p>
          Quickly register customers and build strong relationships.<br />
          Manage interactions effortlessly and grow your business.
        </p>
      </div>

      <div className="customer-form-container">
        <h2>Customer Registration</h2>

        <input
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
        />
        {errors.firstName && <div className="error-msg">{errors.firstName}</div>}

        <input
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
        />
        {errors.lastName && <div className="error-msg">{errors.lastName}</div>}

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        {errors.email && <div className="error-msg">{errors.email}</div>}

        <input
          type="tel"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
        />
        {errors.phoneNumber && <div className="error-msg">{errors.phoneNumber}</div>}

        <select
          value={formData.customerType}
          onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}
        >
          <option value="">Select Type</option>
          <option value="REGULAR">REGULAR</option>
          <option value="PREMIUM">PREMIUM</option>
          <option value="VIP">VIP</option>
        </select>
        {errors.customerType && <div className="error-msg">{errors.customerType}</div>}

        <button className="btn-primary" onClick={handleSubmit}>
          Submit Customer
        </button>

        {success && <div className="success-msg">{success}</div>}
        {apiError && <div className="error-msg">{apiError}</div>}

        <hr />

        {/* Only show interaction button if customer was created */}
        {newCustomerId && (
          <button
            className="btn-secondary"
            onClick={() =>
              navigate("/add-interaction", { state: { customerId: newCustomerId } })
            }
          >
            Go to Add Interaction
          </button>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-disclaimer">
          *All prices shown here are in IND. The names and logos for this CRM are trademarks of CRM Corp. 
          All other trademarks, brand names, or product names belong to their respective holders. 
          Comparison information as of 15th June, 2024.
        </p>
        <div className="footer-links">
          <a href="/terms">Terms of Service</a> | <a href="/privacy">Privacy Policy</a>
        </div>
        <p className="footer-copy">
          © 2025, CRM Corporation Pvt. Ltd. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default CustomerRegistrationForm;
