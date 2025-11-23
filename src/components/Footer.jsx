import React, { useState } from "react";
import { contact, socialLinks } from "../data/projectsData";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic form handling - you can integrate with a backend later
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <footer>
      <section>
        <form onSubmit={handleSubmit} className="contact-form">
          <h3>Get in Touch</h3>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              rows="3"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="button" style={{ marginTop: "1rem" }}>
            Send Message
          </button>
        </form>
      </section>

      <div className="contact-info">
        <section>
          <h3>Address</h3>
          <p>{contact.address}</p>
        </section>

        <section>
          <h3>Phone</h3>
          <p>
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </p>
        </section>

        <section>
          <h3>Email</h3>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </section>

        <section>
          <h3>Social</h3>
          <div className="social-icons">
            <a href={socialLinks.linkedin} title="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href={socialLinks.github} title="GitHub">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </section>
      </div>

      <div className="copyright">
        <p>&copy; 2024 Fazle Hasan. All rights reserved.</p>
        <p>
          Design inspired by{" "}
          <a href="https://html5up.net">HTML5 UP</a>
        </p>
      </div>
    </footer>
  );
}
