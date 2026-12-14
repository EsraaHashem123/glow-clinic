import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1779894015350-c5486bf8f618?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Glow Clinic"
              className="about-image img-fluid"
            />
          </div>

          <div className="col-lg-6 about-content">
            <span>ABOUT US</span>

            <h2>
              Your Beauty Deserves
              <span> The Best Care</span>
            </h2>

            <p>
              At Glow Clinic, we believe that beauty begins
              with confidence. Our expert team provides
              personalized skincare and beauty treatments
              using modern technology.
            </p>

            <div className="about-features">
              <p>✓ Professional Doctors</p>
              <p>✓ Advanced Technology</p>
              <p>✓ Personalized Care</p>
            </div>

            <a href="#services" className="btn hero-btn">
              Learn More
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;