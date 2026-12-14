
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6 hero-content">
            <span className="hero-subtitle">
              WELCOME TO GLOW CLINIC
            </span>

            <h1>
              Reveal Your
              <span> Natural Beauty</span>
            </h1>

            <p>
              Discover the beauty of confidence with our
              professional skincare and beauty treatments.
              Your beauty, our passion.
            </p>

            <div className="hero-buttons">
              <a href="#booking" className="btn hero-btn">
                Book Appointment
              </a>

              <a href="#services" className="btn explore-btn">
                Explore Services
              </a>
            </div>
          </div>

          <div className="col-lg-6 hero-image">
            <img
              src="https://images.unsplash.com/photo-1754211568488-f8481375d6fb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Beauty skincare treatment"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
