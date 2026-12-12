import { ArrowUpRight, Globe2, Layers3, Terminal } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { site } from '../data/site.js';

const infoCards = [
  { Icon: Layers3, label: 'EDUCATION', title: 'BS Computer Science', text: 'Federal Urdu University' },
  { Icon: Terminal, label: 'WHAT I DO', title: 'Full-Stack Development', text: 'Frontend experiences & backend systems' },
  { Icon: Globe2, label: 'WORK PREFERENCE', title: 'On-site preferred · Remote open', text: 'Available for full-time opportunities' },
];

export default function About() {
  return (
    <section className="section page-wrap" id="about">
      <SectionHeading
        number="01"
        eyebrow="A LITTLE ABOUT ME"
        title={<>Curious mind.<br /><span className="muted-heading">Builder's mindset.</span></>}
        description="I enjoy turning ideas into useful, well-crafted digital experiences."
      />
      <div className="about-layout">
        <div className="about-main">
          <p className="about-lead">
            I'm a Computer Science student and developer who enjoys working across the stack — understanding the problem, shaping the experience, and building the technology behind it.
          </p>
          <p className="body-copy">
            My main focus is the JavaScript ecosystem. I work with React on the frontend and Node.js, Express and MongoDB on the backend. I care about clean structure, maintainable code and interfaces that make everyday tasks easier.
          </p>
          <p className="body-copy">
            Right now, I'm building and improving real-world projects, strengthening my engineering fundamentals and looking for an opportunity to grow with a collaborative development team.
          </p>
          <a href="#contact" className="text-link">Let's build something useful <ArrowUpRight size={16} /></a>
        </div>

        <div className="about-side">
          <img className="about-photo" src={site.photo} alt={`Portrait of ${site.name}`} width="700" height="700" loading="lazy" />
          {infoCards.map(({ Icon, label, title, text }) => (
            <div className="info-card" key={label}>
              <span className="info-icon"><Icon size={19} /></span>
              <small>{label}</small>
              <b>{title}</b>
              <p>{text}</p>
              <span className="info-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
