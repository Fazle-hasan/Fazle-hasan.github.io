import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/projectsData';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-image">
                {project.images ? (
                  <div className="multi-images">
                    {project.images.map((img, idx) => (
                      <img key={idx} src={img} alt={`${project.title} ${idx + 1}`} />
                    ))}
                  </div>
                ) : (
                  <img src={project.image} alt={project.title} />
                )}
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="github-link"
                  >
                    <FaGithub /> Source Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
