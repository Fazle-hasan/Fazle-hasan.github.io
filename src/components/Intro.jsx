import React, { useState, useEffect } from 'react';
import './Intro.css';

const Intro = () => {
  const [visible, setVisible] = useState(true);
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = 'Data Scientist & AI Enthusiast';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`intro ${!visible ? 'hidden' : ''}`}>
      {/* Particle Background */}
      <div className="particles">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }}></div>
        ))}
      </div>

      {/* Animated Background Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      {/* Main Content */}
      <div className="intro-content">
        <div className="greeting">Hello, I'm</div>
        <h1 className="name-title">
          <span className="first-name">Fazle</span>
          {' '}
          <span className="last-name">Hasan</span>
        </h1>
        
        <div className="typing-container">
          <span className="typing-text">{text}</span>
          <span className={`cursor ${showCursor ? 'visible' : ''}`}>|</span>
        </div>

        <p className="intro-description">
          Crafting intelligent solutions with Generative AI, Computer Vision, and NLP.
          <br />
          Transforming ideas into impactful projects.
        </p>

        <div className="intro-buttons">
          <button className="scroll-button primary" onClick={scrollToContent}>
            <span>View My Work</span>
            <span className="arrow">→</span>
          </button>
          <a href="#contact" className="scroll-button secondary">
            <span>Get In Touch</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Intro;
