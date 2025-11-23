import React from "react";
import { certifications } from "../data/projectsData";

export default function Certifications() {
  return (
    <section className="section">
      <h2>Certifications</h2>
      <ul>
        {certifications.map((cert, idx) => (
          <li key={idx}>
            <strong>{cert.title}</strong>
            <p style={{ marginTop: "0.3rem", marginBottom: "0.5rem" }}>
              {cert.issuer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
