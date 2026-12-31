
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../Style.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch (error) {
    user = null;
  }

  const isLoggedIn = !!token && !!user;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-logo">
        Work<span>Bridge</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/find-work">Find Work</Link>
        <Link to="/find-talent">Find Talent</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="navbar-buttons">
        {isLoggedIn ? (
          <>
            <Link to="/dashboard" className="navbar-login">
              Dashboard
            </Link>

            <Link to="/my-profile" className="navbar-signup">
              My Profile
            </Link>

            <button
              onClick={handleLogout}
              className="navbar-login"
              type="button"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register" className="navbar-signup">
              Sign Up
            </Link>

            <Link to="/login" className="navbar-login">
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
