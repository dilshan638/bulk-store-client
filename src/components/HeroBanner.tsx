import BSLLogo from './BSLLogo';

const HeroBanner = () => {
  return (
    <section className="hero-banner-section">
      <div className="hero-banner-container">
        <div className="hero-banner-content">
          <div className="hero-banner-text">
            <h1 className="hero-banner-title">
              Bulk Store <span className="hero-banner-highlight">Leader</span>
            </h1>
            <p className="hero-banner-tagline">
              Your Trusted Bulk & Wholesale Partner in Sri Lanka
            </p>
            <div className="hero-banner-buttons">
              <a 
                href="https://wa.me/94760617465" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Contact via WhatsApp
              </a>
              <a href="#products" className="btn btn-secondary">
                Browse Products
              </a>
            </div>
          </div>
          <div className="hero-banner-image">
            <div className="hero-banner-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop&q=80" 
                alt="Warehouse storage facility"
                className="hero-banner-img"
                loading="eager"
              />
              <div className="hero-banner-overlay"></div>
            </div>
            <div className="hero-banner-logo">
              <BSLLogo size="medium" variant="banner" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;

