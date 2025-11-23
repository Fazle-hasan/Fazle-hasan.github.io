import React from "react";
import { socialLinks } from "../data/projectsData";

export default function Navigation() {
  return (
    <nav>
      <ul className="links">
        <li className="active">
          <a href="#portfolio">Portfolio</a>
        </li>
      </ul>
      <ul className="icons">
        <li>
          <a href={socialLinks.linkedin} className="icon brands fa-linkedin">
            <span className="label">LinkedIn</span>
          </a>
        </li>
        <li>
          <a href={socialLinks.github} className="icon brands fa-github">
            <span className="label">GitHub</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
