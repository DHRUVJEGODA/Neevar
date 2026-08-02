import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube } from "lucide-react";
import Logo from "../common/Logo";

function Footer() {
  return (
    <footer>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Handcrafted with reverence. Rooted in nature. Made for a greener tomorrow.</p>
          <div className="socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="Youtube">
              <Youtube size={16} />
            </a>
          </div>
        </div>
        <div>
          <strong>Explore</strong>
          <Link to="/shop">Shop all</Link>
          <Link to="/shop">Collections</Link>
          <a href="/#story">Our story</a>
          <Link to="/blog">Journal</Link>
        </div>
        <div>
          <strong>Help</strong>
          <Link to="/contact">Contact us</Link>
          <Link to="/shipping">Shipping policy</Link>
          <Link to="/returns">Returns &amp; refunds</Link>
          <Link to="/privacy">Privacy policy</Link>
        </div>
        <div>
          <strong>We&apos;re here for you</strong>
          <p>hello@neevar.in</p>
          <p>+91 98765 43210</p>
          <p>Mon - Sat, 10 AM to 6 PM</p>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© 2026 Neevar. All rights reserved.</span>
        <span>Made with reverence in India</span>
      </div>
    </footer>
  );
}

export default Footer;
