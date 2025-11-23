import React from "react";
import { awards } from "../data/projectsData";

export default function Awards() {
  return (
    <section className="section">
      <h2>Awards</h2>
      <ul>
        {awards.map((award, idx) => (
          <li key={idx}>
            <strong>{award.title}</strong>
            <p style={{ marginTop: "0.3rem", marginBottom: "0.5rem" }}>
              {award.issuer}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
