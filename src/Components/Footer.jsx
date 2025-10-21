import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <h5>Hotel Hariyali</h5>
          <p>
            123 Main Street,<br />
            Varanasi, India<br />
            Phone: +91 1234567890
          </p>
        </div>

        {/* Social & Copyright */}
        <div className="footer-mid">
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"><FaYoutube /></a>
          </div>
          <p>© 2025 Arc Hotel | All Rights Reserved</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#team">Our Team</a></li>
            <li><a href="#reservation">Reservations</a></li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="footer-hours">
          <h3>Opening Hours</h3>
          <div className="hours-item">
            <span>Monday - Thursday</span>
            <span>11:00 AM - 10:00 PM</span>
          </div>
          <div className="hours-item">
            <span>Friday - Saturday</span>
            <span>11:00 AM - 11:00 PM</span>
          </div>
          <div className="hours-item">
            <span>Sunday</span>
            <span>10:00 AM - 9:00 PM</span>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe to our newsletter for updates and special offers.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" className="newsletter-input" />
            <button type="submit" className="newsletter-btn">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="footer-map">
          <iframe
            title="Hotel Hariyali Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1329.0257879393855!2d75.55480399683861!3d31.237970628689993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5ceb6af378e7%3A0xa8149a53d9b2805!2sCT%20Group%20of%20Institutions!5e1!3m2!1sen!2sin!4v1760456021392!5m2!1sen!2sin"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </footer>
  );
}
