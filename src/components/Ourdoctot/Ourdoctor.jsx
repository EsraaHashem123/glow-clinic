
import './Ourdoctor.css';

function Ourdoctor() {
  return (
<section className="doctors-section" id="doctors">
  <div className="container">

    <div className="section-heading text-center">
      <span>MEET OUR TEAM</span>
      <h2>Meet Our Specialists</h2>
      <p>Professional care from experts who put your beauty first.</p>
    </div>

    <div className="doctors-list">

      <div className="doctor-profile">
        <img src="https://plus.unsplash.com/premium_photo-1661341423936-40b48564a5bf?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Dr. Sarah Ahmed" />
        <div>
          <h4>Dr. Sarah Ahmed</h4>
          <span>Dermatologist</span>
          <p>Skincare & Skin Rejuvenation</p>
        </div>
      </div>

      <div className="doctor-profile">
        <img src="https://images.unsplash.com/photo-1688588162416-f7a7e726e0bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Dr. Maya Hassan" />
        <div>
          <h4>Dr. Maya Hassan</h4>
          <span>Aesthetic Specialist</span>
          <p>Beauty & Aesthetic Treatments</p>
        </div>
      </div>

      <div className="doctor-profile">
        <img src="https://images.unsplash.com/photo-1758691463582-11aea602cd4a?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Dr. Omar Ali" />
        <div>
          <h4>Dr. Omar Ali</h4>
          <span>Laser Specialist</span>
          <p>Advanced Laser Treatments</p>
        </div>
      </div>

    </div>

  </div>
</section>
  );
}
export default Ourdoctor;
