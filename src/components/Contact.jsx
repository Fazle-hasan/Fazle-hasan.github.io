import React, { useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { contactInfo } from '../data/projectsData';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Form submission would be handled here!');
    console.log('Form data:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-form">
            <h2>Get In Touch</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>

          <div className="contact-info">
            <div className="info-item">
              <FaMapMarkerAlt />
              <div>
                <h3>Address</h3>
                <p>{contactInfo.address}</p>
              </div>
            </div>
            <div className="info-item">
              <FaPhone />
              <div>
                <h3>Phone</h3>
                <p>{contactInfo.phone}</p>
              </div>
            </div>
            <div className="info-item">
              <FaEnvelope />
              <div>
                <h3>Email</h3>
                <p>{contactInfo.email}</p>
              </div>
            </div>
            <div className="info-item social">
              <h3>Social</h3>
              <div className="social-links">
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                </a>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; 2024 Fazle Hasan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
