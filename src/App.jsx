import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Backend from './components/Backend.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="hero-bottom-line page-wrap">
          <span>01 — INTRODUCTION</span>
          <span>SCROLL DOWN ↓</span>
        </div>
        <About />
        <Skills />
        <Backend />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
