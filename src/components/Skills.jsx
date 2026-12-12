import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { skillGroups } from '../data/projects.js';
import { inView } from '../lib/motion.js';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-wrap">
        <SectionHeading
          number="02"
          eyebrow="MY TOOLKIT"
          title={<>Tools I use to<br /><span className="muted-heading">make things work.</span></>}
          description="A practical set of technologies I use to design, develop and ship web applications."
        />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <motion.div className="skill-card" key={group.title} {...inView} viewport={{ once: true, amount: 0.25 }}>
              <div className="skill-card-top"><span>0{i + 1}</span><ArrowUpRight size={17} /></div>
              <h3>{group.title}</h3>
              <div className="skill-pills">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="skills-note"><span className="status-dot" /> Always learning, always improving.</div>
      </div>
    </section>
  );
}
