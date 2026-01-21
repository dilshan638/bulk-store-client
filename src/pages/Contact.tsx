import { WhatsAppIcon, LocationIcon } from '../components/Icons';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in Touch with Our Team</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>We'd Love to Hear from You</h2>
            <p>
              Have questions about our products or services? Our team is here to help. 
              Reach out to us via WhatsApp for the fastest response, or visit us at our 
              location in Colombo.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-icon whatsapp">
                  <WhatsAppIcon />
                </div>
                <h3>WhatsApp</h3>
                <p>Quick response guaranteed</p>
                <a 
                  href="https://wa.me/94760617465" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link-btn"
                >
                  Message Us: +94 76 061 7465
                </a>
              </div>

              <div className="contact-card">
                <div className="contact-icon location">
                  <LocationIcon />
                </div>
                <h3>Location</h3>
                <p>Visit us in Colombo</p>
                <a 
                  href="https://maps.google.com/?q=Colombo" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link-btn"
                >
                  View on Map
                </a>
              </div>
            </div>

            <div className="contact-hours">
              <h3>Business Hours</h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span className="day">Monday - Friday</span>
                  <span className="time">9:00 AM - 6:00 PM</span>
                </div>
                <div className="hours-item">
                  <span className="day">Saturday</span>
                  <span className="time">9:00 AM - 4:00 PM</span>
                </div>
                <div className="hours-item">
                  <span className="day">Sunday</span>
                  <span className="time">Closed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <h2>Ready to Start Your Order?</h2>
            <p>
              Browse our extensive catalog of 200+ products and contact us via WhatsApp 
              to discuss your wholesale requirements. We're here to help you find exactly 
              what you need.
            </p>
            <a 
              href="https://wa.me/94760617465?text=Hi, I'm interested in your wholesale products. Can you help me?" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary btn-large"
            >
              <WhatsAppIcon />
              Start WhatsApp Conversation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

