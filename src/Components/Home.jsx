import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      {/* Heading */}
      <h1 className="mb-4 fw-bold text-dark">Welcome to Our Website</h1>
      <p className="lead mb-5 text-muted">
        Discover our services and learn more about how we protect your data.
      </p>

      {/* Privacy Policy Button */}
      <button
        type="button"
        className="btn btn-primary px-4 py-2"
        onClick={() => window.location.href = "/privacy-policy"}
      >
        View Privacy Policy
      </button>
    </div>
  );
};

export default Home;
