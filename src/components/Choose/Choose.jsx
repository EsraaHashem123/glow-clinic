import'./Choose.css';
function Choose() {
  return (
    
<section className="why-section" id="why-us">
  <div className="container">
    <div className="row align-items-center g-5">

      <div className="col-lg-6">
        <div className="why-video">
          <video controls playsInline>
            <source
              src="/glow-clinic-video.mp4"
              type="video/mp4"
            />
            Your browser does not support video.
          </video>
        </div>
      </div>

      <div className="col-lg-6 why-content">
        <span>WHY CHOOSE US</span>

        <h2>
          Why Choose
          <span> Glow Clinic?</span>
        </h2>

        <p>
          We combine expertise, advanced technology,
          and personalized care to help you feel
          confident and beautiful.
        </p>

        <div className="why-item">
          <h5>01. Expert Specialists</h5>
          <p>Experienced professionals dedicated to your care.</p>
        </div>

        <div className="why-item">
          <h5>02. Advanced Technology</h5>
          <p>Modern equipment for safe and effective treatments.</p>
        </div>

        <div className="why-item">
          <h5>03. Personalized Care</h5>
          <p>Every treatment is designed around your needs.</p>
        </div>

        <div className="why-item">
          <h5>04. Comfortable Experience</h5>
          <p>A relaxing environment where you feel cared for.</p>
        </div>

      </div>
    </div>
  </div>
</section>
  );
}
export default Choose;