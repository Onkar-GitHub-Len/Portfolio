import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        <h3>Onkar Dheemate</h3>
        <p>Web Developer | Python Automation | Cloud Computing Enthusiast</p>

        <div className="footer-links">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:youremail@example.com">Email</a>
        </div>

        <p className="footer-copy">
          © 2025 Onkar Dheemate. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
