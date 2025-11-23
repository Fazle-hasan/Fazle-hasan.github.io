import React from 'react';
import { skills, awards, certifications } from '../data/projectsData';
import './Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="skills-section">
          <h2>Technical Skills</h2>
          <hr />
          <div className="skill-item">
            <strong>Languages:</strong> {skills.languages}
          </div>
          <div className="skill-item">
            <strong>Generative AI:</strong> {skills.generativeAI}
          </div>
          <div className="skill-item">
            <strong>Technologies:</strong> {skills.technologies}
          </div>
          <div className="skill-item">
            <strong>Database:</strong> {skills.database}
          </div>
        </div>

        <div className="awards-section">
          <h2>Awards</h2>
          <ul>
            {awards.map((award, index) => (
              <li key={index}>
                <strong>{award.title}</strong>
                <p>{award.organization}, {award.year}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="certifications-section">
          <h2>Certifications</h2>
          <ul>
            {certifications.map((cert, index) => (
              <li key={index}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
