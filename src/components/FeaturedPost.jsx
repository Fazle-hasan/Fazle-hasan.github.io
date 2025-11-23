import React from "react";

export default function FeaturedPost() {
  return (
    <article className="featured-post">
      <header className="major">
        <span className="date">About me</span>
        <h3>Associate Data Scientist at JPL</h3>
        <h3 style={{ fontSize: "1rem", color: "#666" }}>
          Generative AI, Computer vision & NLP enthusiast
        </h3>
        <p style={{ marginTop: "1rem" }}>
          My interests lie in building end-to-end AI solutions in NLP, Computer
          Vision, and Multimodal domains.
          <br />
          I'm proficient in Python and experienced in using it for various
          tasks.
          <br />
          Currently working on projects based on Generative AI, Computer Vision,
          and NLP.
        </p>
      </header>

      <ul className="actions special">
        <h2>Projects</h2>
      </ul>
    </article>
  );
}
