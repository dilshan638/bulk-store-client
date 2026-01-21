import { StarIcon, CheckIcon, ShoppingBagIcon } from '../components/Icons';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Your Trusted Wholesale Partner</p>
        </div>
      </div>

      <div className="container">
        <section className="about-content">
          <div className="about-intro">
            <h2>Welcome to Bulk Store Leader</h2>
            <p>
              Bulk Store Leader - Wholesale is a leading supplier of premium accessories 
              based in Colombo, Sri Lanka. We specialize in providing high-quality wholesale 
              products to retailers and businesses worldwide.
            </p>
            <p>
              With over 200+ products in our catalog, we offer an extensive range of 
              accessories including jewelry, eyewear, watches, bags, belts, and much more. 
              Our commitment to quality, competitive pricing, and exceptional customer service 
              has made us a trusted partner for businesses across the globe.
            </p>
          </div>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon">
                <ShoppingBagIcon />
              </div>
              <h3>Extensive Product Range</h3>
              <p>Over 200+ carefully selected accessories to meet all your wholesale needs</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <StarIcon />
              </div>
              <h3>Premium Quality</h3>
              <p>We source only the finest products, ensuring durability and customer satisfaction</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <CheckIcon />
              </div>
              <h3>Reliable Service</h3>
              <p>Dedicated support team ready to assist you with all your wholesale requirements</p>
            </div>
          </div>

          <div className="about-mission">
            <h2>Our Mission</h2>
            <p>
              To provide businesses with access to high-quality wholesale accessories at 
              competitive prices, while maintaining the highest standards of customer service 
              and reliability. We believe in building long-term partnerships with our clients 
              and supporting their growth.
            </p>
          </div>

          <div className="about-values">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h4>Quality First</h4>
                <p>We never compromise on the quality of our products</p>
              </div>
              <div className="value-item">
                <h4>Customer Focus</h4>
                <p>Your success is our success - we're here to help you grow</p>
              </div>
              <div className="value-item">
                <h4>Integrity</h4>
                <p>Honest, transparent, and reliable in all our dealings</p>
              </div>
              <div className="value-item">
                <h4>Innovation</h4>
                <p>Continuously expanding our product range to meet market demands</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;

