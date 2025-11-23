import React from "react";

export default function Intro() {
  const scrollToMain = () => {
    const mainElement = document.querySelector("main");
    if (mainElement) {
      mainElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="intro">
      <h1>My Portfolio</h1>
      <p>
        A showcase of my projects and skills. Explore my work in Generative AI,
        Computer Vision, and NLP.
      </p>
      <button className="button icon solid solo" onClick={scrollToMain}>
        <i className="fas fa-arrow-down"></i> Continue
      </button>
    </div>
  );
}
