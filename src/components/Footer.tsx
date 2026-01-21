import { Link } from 'react-router-dom';
import { WhatsAppIcon, LocationIcon } from './Icons';
import BSLLogo from './BSLLogo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <BSLLogo size="small" />
            <p className="footer-description" style={{ marginTop: '16px' }}>
              Your trusted partner for bulk wholesale accessories. Quality products at competitive prices.
            </p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <a href="https://wa.me/94760617465" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span>+94 76 061 7465</span>
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Colombo" target="_blank" rel="noopener noreferrer">
                  <LocationIcon />
                  <span>Colombo, Sri Lanka</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bulk Store Leader - Wholesale. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

