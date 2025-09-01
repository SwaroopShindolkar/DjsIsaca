import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        Have questions, ideas, or want to collaborate? <br />
        We’d love to hear from you.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      <div className="contact-details">
        <p>
          📧 Email: <span>isaca@djsce.ac.in</span>
        </p>
        <p>
          📍 Location:{" "}
          <span>
            DJSCE, Bhaktivedanta Swami Rd, opp. Cooper Hospital, Navpada, JVPD
            Scheme, Vile Parle, Mumbai, Maharashtra 400056, India
          </span>
        </p>
      </div>
    </div>
  );
};

export default Contact;
