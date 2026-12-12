import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import { backendAreas } from '../data/backend.js';
import { inView } from '../lib/motion.js';

export default function Backend() {
  return (
    <section className="section page-wrap" id="backend">
      <SectionHeading
        number="03"
        eyebrow="BACKEND WORK"
        title={<>What happens<br /><span className="muted-heading">behind the screen.</span></>}
        description="The server-side pieces I've built across my projects — from authentication to inventory logic."
      />
      <div className="backend-grid">
        {backendAreas.map(({ icon: Icon, title, text, projects }) => (
          <motion.div className="backend-card" key={title} {...inView} viewport={{ once: true, amount: 0.2 }}>
            <span className="info-icon"><Icon size={19} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="backend-tags">
              {projects.map((name) => <span key={name}>{name}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
