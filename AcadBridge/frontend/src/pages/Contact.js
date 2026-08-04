import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">

      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>
          Have questions or need assistance? We'd love to hear from you.
        </p>
      </div>

      <div className="contact-content">

        <div className="contact-card">
          <h2>📧 Email</h2>
          <p>admin@acadbridge.com</p>
        </div>

        <div className="contact-card">
          <h2>📍 Location</h2>
          <p>Department of Computer Science & Engineering</p>
          <p>&nbsp;Vishnu Women's University, Bhimavaram</p>
        </div>

        <div className="contact-card">
          <h2>📞 Phone</h2>
          <p>+91 9876543210</p>
        </div>

      </div>

      <div className="contact-form">

        <h2>Send us a Message</h2>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
        ></textarea>

        <button>
          Send Message
        </button>

      </div>

    </div>
  );
}

export default Contact;