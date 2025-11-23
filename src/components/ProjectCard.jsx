import React from "react";

export default function ProjectCard({ project }) {
  return (
    <article className="post">
      <div className="post-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="post-content">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        {project.sourceCode && (
          <ul className="post-links">
            <li>
              <a href={project.sourceCode} target="_blank" rel="noreferrer">
                Source Code
              </a>
            </li>
          </ul>
        )}
      </div>
    </article>
  );
}
