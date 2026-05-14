import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css"; // Or your CSS path

function LandingPage() {
  return (
    <div className="landing flex flex-col items-center text-center min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="w-full bg-blue-600 text-white py-16 px-4 shadow-md">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to the CRM System
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Manage customers, track interactions, and gain insights with ease.
        </p>
        <Link
          to="/login"
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-100 transition"
        >
          Get Started
        </Link>
      </header>

      <section className="flex flex-col md:flex-row gap-6 mt-12 px-6 max-w-5xl">
        <div className="flex-1 bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2 text-blue-600"> Admin</h3>
          <p className="text-gray-600">
            Full access to customer records, user management, and reports.
          </p>
        </div>

        <div className="flex-1 bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2 text-green-600"> Sales Rep</h3>
          <p className="text-gray-600">
            Register new customers, manage interactions, and track deals.
          </p>
        </div>

        <div className="flex-1 bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2 text-purple-600"> Analyst</h3>
          <p className="text-gray-600">
            View detailed analytics and generate insights for better decisions.
          </p>
        </div>
      </section>

      <footer className="mt-auto py-6 bg-gray-100 w-full text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} CRM System. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
