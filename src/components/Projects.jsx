import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Github } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import { projects } from '../data/projects.js';
import { inView } from '../lib/motion.js';

function ProjectCard({ project }) {
  const { number, category, status, name, description, highlights, stack, privateNote, link, github, frontend, accent, type } = project;

  return (
    <motion.article className={`project-card project-${accent}`} {...inView} viewport={{ once: true, amount: 0.12 }}>
      <div className="project-info">
        <div className="project-topline">
          <span>{number} / {category}</span>
          <span className="project-status"><i />{status}</span>
        </div>
        <h3>{name}</h3>
        <p className="project-description">{description}</p>
        <ul className="project-highlights">
          {highlights.map((point) => <li key={point}><Check size={14} />{point}</li>)}
        </ul>
        <div className="project-stack">
          {stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        {privateNote && <p className="private-note">{privateNote}</p>}
        <div className="project-links">
          {link && <a href={link} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={15} /></a>}
          {github && <a href={github} target="_blank" rel="noreferrer">Backend / Source <Github size={15} /></a>}
          {frontend && <a href={frontend} target="_blank" rel="noreferrer">Frontend <Github size={15} /></a>}
        </div>
      </div>
      <ProjectVisual type={type} />
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="section page-wrap" id="projects">
      <SectionHeading
        number="04"
        eyebrow="SELECTED WORK"
        title={<>A few things I've<br /><span className="muted-heading">been building.</span></>}
        description="Projects that reflect how I approach real problems, product thinking and full-stack development."
      />
      <div className="projects-list">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}
