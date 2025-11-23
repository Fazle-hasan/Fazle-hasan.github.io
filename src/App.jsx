import React from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Intro />
      <Header />
      <main>
        <About />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}

export default App;
