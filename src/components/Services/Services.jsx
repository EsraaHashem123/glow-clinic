
import './Services.css';

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        <div className="section-heading text-center">
          <span>WHAT WE OFFER</span>
          <h2>Our Beauty Services</h2>
          <p>
            Discover our professional treatments
            designed to enhance your natural beauty.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1761718209835-c8586b7dcac0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Facial Treatment" />
              <div className="service-info">
                <h4>Facial Treatments</h4>
                <p>Refresh and nourish your skin with our professional facial treatments.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1700760934166-4c766d708139?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Laser Hair Removal" />
              <div className="service-info">
                <h4>Laser Hair Removal</h4>
                <p>Enjoy smooth and beautiful skin with advanced laser technology.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://plus.unsplash.com/premium_photo-1716632012423-d4d0e2e63d57?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Skin Rejuvenation" />
              <div className="service-info">
                <h4>Skin Rejuvenation</h4>
                <p>Restore your skin's glow and improve its natural appearance.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Anti Aging" />
              <div className="service-info">
                <h4>Anti-Aging Treatments</h4>
                <p>Discover treatments designed to refresh and care for your skin.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1728949202477-bad2935775cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Acne Treatment" />
              <div className="service-info">
                <h4>Acne Treatment</h4>
                <p>Personalized skincare solutions for clearer-looking skin.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="service-card">
              <img src="https://plus.unsplash.com/premium_photo-1661393389125-a9d061dfd257?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Body Contouring" />
              <div className="service-info">
                <h4>Body Contouring</h4>
                <p>Explore modern non-surgical body contouring treatments.</p>
                <a href="#booking">Learn More →</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;
