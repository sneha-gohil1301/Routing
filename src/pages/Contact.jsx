import React from "react";
function ContactUs() {
  return (
    <div className="contact-wrapper">
      {/* Heading */}
      <div className="contact-header">
        <h1>Contact Us</h1>

        {/* Form */}
        <div className="contact-form">
          <input type="text" placeholder="Enter Your Name" />
          <input type="email" placeholder="Enter Your Email Address" />
          <button>SUBMIT</button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="info-section">
        <div className="info-card">
          <h3>CALL US 📞</h3>
          <p>1 (234) 567-891</p>
          <p>1 (234) 987-654</p>
        </div>

        <div className="info-card">
          <h3>📍 LOCATION</h3>
          <p>121 Rock Street, 21 Avenues</p>
          <p>New York, NY 2103-90000</p>
        </div>

        <div className="info-card">
          <h3>⏰ HOURS</h3>
          <p>Mon - Fri: 11am - 8pm</p>
          <p>Sat - Sun: 6am - 8pm</p>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
