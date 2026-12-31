import React from "react";
import { Link } from "react-router-dom";
import "../Style.css";

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-content">

        <div className="footer-about">
          <h2>
            Work<span>Bridge</span>
          </h2>

          <p>
            Connecting talented freelancers with exciting
            opportunities. Connect, collaborate and grow
            with WorkBridge.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <a href="/#categories">Categories</a>
          <a href="/#freelancers">Find Work</a>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <Link to="/register">Sign Up</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@workbridge.com</p>
          <p>Website: WorkBridge</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 WorkBridge. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
