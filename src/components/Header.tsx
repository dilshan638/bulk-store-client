import { Link, useLocation } from 'react-router-dom';
import { WhatsAppIcon, LocationIcon } from './Icons';
import BSLLogo from './BSLLogo';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-content">
            <div className="header-contact">
              <a href="https://wa.me/94760617465" target="_blank" rel="noopener noreferrer" className="contact-link">
                <WhatsAppIcon />
                <span>+94 76 061 7465</span>
              </a>
              <a href="https://maps.google.com/?q=Colombo" target="_blank" rel="noopener noreferrer" className="contact-link">
                <LocationIcon />
                <span>Colombo, Sri Lanka</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <Link to="/" className="logo-link">
              <BSLLogo size="medium" />
            </Link>
            <ul className="nav-menu">
              <li>
                <Link to="/" className={isActive('/') ? 'active' : ''}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className={isActive('/about') ? 'active' : ''}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>
                  Contact Us
                </Link>
              </li>
              <li>
                <ThemeToggle />
              </li>
              <li>
                <a 
                  href="https://wa.me/94760617465" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="whatsapp-btn"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

