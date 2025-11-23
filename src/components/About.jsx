import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <div className="container">
        <div className="about-content">
          <div className="profile-section">
            <div className="profile-image-wrapper">
              <div className="profile-glow"></div>
              <div className="profile-image">
                <div className="image-placeholder">
                  <span className="initials">FH</span>
                </div>
              </div>
              <div className="profile-ring"></div>
            </div>
            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2+</span>
                <span className="stat-label">Years Exp</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Certifications</span>
              </div>
            </div>
          </div>

          <div className="about-text">
            <span className="date-badge">About me</span>
            <h2 className="gradient-text">Associate Data Scientist at JPL</h2>
            <h3>Generative AI, Computer vision & NLP enthusiast</h3>
            <p>
              My interests lie in building end-to-end AI solutions in NLP, Computer Vision, and Multimodal domains.
              I'm proficient in Python and experienced in using it for various tasks.
              Currently working on projects based on Generative AI, Computer Vision, and NLP.
            </p>
            <div className="expertise-tags">
              <span className="tag">Generative AI</span>
              <span className="tag">Computer Vision</span>
              <span className="tag">NLP</span>
              <span className="tag">Python</span>
              <span className="tag">Machine Learning</span>
              <span className="tag">Deep Learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
