import { useState } from "react";
import "./Navbar.css";
import Topbar from "./Topbar";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Toggle hamburger menu
  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Close menu after clicking a link (mobile)
  const handleLinkClick = () => {
    if (menuOpen) setMenuOpen(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false); // Close menu on logout
    navigate("/login");
  };

  return (
    <>
      <Topbar />
      <nav className="navbar container-fluid">
        <div className="logo">
          <h2>Hotel <span>Hariyali Retreat</span></h2>
        </div>

        {/* Hamburger for mobile */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={handleLinkClick}>Home</Link></li>
          <li><Link to="/menu" onClick={handleLinkClick}>Menu</Link></li>
          <li><Link to="/about" onClick={handleLinkClick}>About</Link></li>
          <li><Link to="/rooms" onClick={handleLinkClick}>Rooms</Link></li>
          <li><Link to="/services" onClick={handleLinkClick}>Services</Link></li>
          <li><Link to="/events" onClick={handleLinkClick}>Events</Link></li>
          <li><Link to="/contact" onClick={handleLinkClick}>Contact</Link></li>
          <li>
            <Link
              to="/booking-form"
              className="book-btn btn-outline-primary"
              onClick={handleLinkClick}
            >
              Book Now
            </Link>
          </li>
        </ul>

        {/* Right side login/logout */}
        <div className="navbar-links">
          {token ? (
            <>
              <span className="navbar-username">Hello, {user?.name || "User"}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn">Login</Link>
              {/* <Link to="/signup" className="nav-btn">Signup</Link> */}
            </>
          )}
        </div>
      </nav>
    </>
  );
}
