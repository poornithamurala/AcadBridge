import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/acadbridge-logo.png";

function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    localStorage.removeItem("userName");

    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img
          src={logo}
          alt="AcadBridge Logo"
          className="logo-img"
        />
        <h2>AcadBridge</h2>
      </div>

      <ul className="nav-links">

        {/* Home */}
        <li>
          <Link to="/">Home</Link>
        </li>

        {/* Hide About & Contact only for Admin */}
        {role !== "admin" && (
          <>
            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </>
        )}

        {/* Guest Navigation */}
        {!token ? (
          <>
            <li>
              <Link to="/request-access">
                Apply for Access
              </Link>
            </li>

            <li>
              <Link to="/login">
                Login
              </Link>
            </li>
          </>
        ) : (
          <>
            {/* Student Navigation */}
            {role === "student" && (
              <>
                <li>
                  <Link to="/dashboard">
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    to="/dashboard?tab=profile"
                    className="profile-btn"
                  >
                    👤 {userName || "Profile"}
                  </Link>
                </li>
              </>
            )}

            {/* Admin Navigation */}
            {role === "admin" && (
              <li>
                <Link to="/admin-dashboard">
                  Admin Dashboard
                </Link>
              </li>
            )}

            {/* Logout */}
            <li>
  <a
    href="#"
    className="logout-link"
    onClick={(e) => {
      e.preventDefault();
      handleLogout();
    }}
  >
    Logout
  </a>
</li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;