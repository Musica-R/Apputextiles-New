import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

/* Same links as the navbar — keeps Quick Links in sync with site navigation */
const navLinks = [
  { to: "/", label: "New Arrivals" },
  { to: "/product", label: "Shop Shirts" },
  { to: "/wholesale", label: "Wholesale" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Customer Support" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer Columns */}
        <div className="footer-column">
          <h3 className="footer-title">Appu Textiles Mens Wear</h3>
          <p className="footer-text">
            Appu Textiles — quality men's shirts in half sleeve and full sleeve,
            sizes 36 to 44, made for everyday comfort and a sharp finish.
          </p>
          <p className="footer-text">GSTIN: 33AVVPD8682M1ZQ</p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Customer Service</h4>
          <ul className="footer-links">
            <li><Link to="/profile">Shipping Info</Link></li>
            <li><Link to="/profile">Returns</Link></li>
            <li><Link to="/contact">FAQ</Link></li>
            <li><Link to="/contact">Support</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Visit / Call Us</h4>
          <p className="footer-text">
            15-6-6A, Mariamman Kovil Street,<br />
            Kolathur – 636 303,<br />
            Mettur Tk., Salem Dt.
          </p>
          <p className="footer-text">
            <a href="tel:+919994976200">99949 76200</a>
            {" / "}
            <a href="tel:+917358330988">73583 30988</a>
          </p>
          <div className="social-links">
            <a className="social" href="tel:+919994976200" aria-label="Call us">
              <FaPhoneAlt />
            </a>
            <a
              className="social"
              href="https://wa.me/919994976200"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Appu Textiles — Blue Star Mens Wear. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
