import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>DjsIsaca</h3>
        <p>
          Empowering students in cybersecurity, technology, and innovation.
        </p>
        
        <p className="footer-copy">
          © {new Date().getFullYear()} DjsIsaca. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
