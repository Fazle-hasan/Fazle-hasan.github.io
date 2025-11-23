import React from "react";
import { skills } from "../data/projectsData";

export default function Skills() {
  const skillItems = [
    {
      category: "Languages",
      icon: "fa-code",
      skills: skills.languages,
      color: "#3498db"
    },
    {
      category: "Generative AI",
      icon: "fa-brain",
      skills: skills.generativeAI,
      color: "#e74c3c"
    },
    {
      category: "Technologies",
      icon: "fa-cogs",
      skills: skills.technologies,
      color: "#2ecc71"
    },
    {
      category: "Database",
      icon: "fa-database",
      skills: skills.database,
      color: "#f39c12"
    }
  ];

  return (
    <section className="section skills-section">
      <h2>
        <i className="fas fa-tools"></i> Technical Skills
      </h2>
      <div className="skills-grid">
        {skillItems.map((item, idx) => (
          <div key={idx} className="skill-category" style={{ borderLeftColor: item.color }}>
            <div className="skill-header">
              <i className={`fas ${item.icon}`}></i>
              <h3>{item.category}</h3>
            </div>
            <ul>
              {item.skills.map((skill, sidx) => (
                <li key={sidx}>
                  <span className="skill-dot"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
