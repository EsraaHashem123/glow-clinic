import "./Footer.css";

function Footer(){
    return(
<footer className="glow-footer" id="contact">
  <div className="container">
    <div className="row g-4">

      <div className="col-lg-4 col-md-6">
        <h3 className="footer-logo">Glow Clinic</h3>
        <p>
          Discover your natural beauty with our
          professional skincare and aesthetic
          treatments. Your beauty, our passion.
        </p>

        <div className="footer-social">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Instagram">◎</a>
          <a href="#" aria-label="Twitter">𝕏</a>
        </div>
      </div>

      <div className="col-lg-2 col-md-6">
        <h5>Quick Links</h5>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#doctors">Our Doctors</a></li>
          <li><a href="#why-us">Why Choose Us</a></li>
        </ul>
      </div>

      <div className="col-lg-3 col-md-6">
        <h5>Our Services</h5>
        <ul>
          <li><a href="#services">Facial Treatments</a></li>
          <li><a href="#services">Laser Hair Removal</a></li>
          <li><a href="#services">Skin Rejuvenation</a></li>
          <li><a href="#services">Anti-Aging</a></li>
          <li><a href="#services">Body Contouring</a></li>
        </ul>
      </div>

      <div className="col-lg-3 col-md-6">
        <h5>Contact Us</h5>
        <ul className="footer-contact">
          <li>📍 -----------------</li>
          <li>📞 -----------------</li>
          <li>✉️ info@glowclinic.com</li>
          <li>🕒 evry day 9:12</li>
        </ul>
      </div>

    </div>

    <div className="footer-bottom">
      <p>© 2026 Glow Clinic. All Rights Reserved.</p>
    </div>
  </div>
</footer>
  );
}
export default Footer;