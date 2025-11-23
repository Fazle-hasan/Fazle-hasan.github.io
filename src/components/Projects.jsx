import React from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/projectsData";

export default function Projects() {
  return (
    <section className="posts">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
