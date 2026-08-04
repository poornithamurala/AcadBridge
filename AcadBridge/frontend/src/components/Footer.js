import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo & Description */}
        <div className="footer-section">
          <h1 style={{color: "#60a5fa"}}>AcadBridge</h1>
          <p style={{ fontSize: "17px", fontWeight: "bold" }}>
            Where Knowledge Lives On...
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/request-access">Apply for Access</Link>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>📧 admin@acadbridge.edu</p>
          <p>📍 Department of Computer Science & Engineering </p>
            <p>&nbsp; &nbsp; &nbsp; &nbsp;Vishnu Women's University, Bhimavaram</p>
          <p>📞 +91 9876543210</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 AcadBridge. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;