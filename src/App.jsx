import React from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Intro from "./components/Intro";
import FeaturedPost from "./components/FeaturedPost";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Awards from "./components/Awards";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";
import "./styles/main.css";

function App() {
  return (
    <div className="wrapper">
      <Header />
      <Navigation />
      <Intro />

      <main>
        <FeaturedPost />
        <Projects />
        <Skills />
        <Awards />
        <Certifications />
      </main>

      <Footer />
    </div>
  );
}

export default App;
