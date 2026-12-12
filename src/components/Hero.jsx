import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Sparkles } from 'lucide-react';
import { fadeUp } from '../lib/motion.js';
import { site } from '../data/site.js';

const codeLines = [
  <><span className="code-purple">const</span> developer = {'{'}</>,
  <>{'  '}name: <span className="code-green">'Hassan Shah'</span>,</>,
  <>{'  '}role: <span className="code-green">'Full-Stack Dev'</span>,</>,
  <>{'  '}stack: [</>,
  <>{'    '}<span className="code-orange">'React'</span>, <span className="code-orange">'Node.js'</span>,</>,
  <>{'    '}<span className="code-orange">'MongoDB'</span></>,
  <>{'  '}],</>,
  <>{'  '}mindset: <span className="code-green">'Always learning'</span></>,
  <>{'}'};</>,
];

function CodeCard() {
  return (
    <div className="code-card">
      <div className="code-top"><span /><span /><span /><small>developer.js</small></div>
      <pre>
        {codeLines.map((line, i) => <Fragment key={i}>{line}{'\n'}</Fragment>)}
      </pre>
      <div className="code-bottom">
        <span><i /> AVAILABLE_FOR_WORK</span>
        <span>01 — 04</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero page-wrap" id="home">
      <div className="hero-grid" />
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeUp} className="availability">
          <span className="status-dot" /> OPEN TO FULL-TIME · ON-SITE PREFERRED · REMOTE TOO
        </motion.div>
        <motion.p variants={fadeUp} className="hero-intro">
          <img className="hero-avatar" src={site.avatar} alt={site.name} width="56" height="56" />
          <span>Hey, I'm {site.name} <span className="hero-spark">✳</span></span>
        </motion.p>
        <motion.h1 variants={fadeUp}>
          Building digital<br />products with <span>purpose.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="hero-description">
          I'm a Full-Stack MERN Developer focused on building practical web applications — from thoughtful interfaces to reliable backend systems.
        </motion.p>
        <motion.div variants={fadeUp} className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#contact">Get in touch <ArrowRight size={16} /></a>
          <a className="button button-ghost" href={site.resume} download>Resume <Download size={16} /></a>
        </motion.div>
        <motion.div variants={fadeUp} className="hero-meta">
          <span><i /> BASED IN PAKISTAN</span>
          <span>JAVASCRIPT · REACT · NODE.JS</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-art"
        initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.25 }}
      >
        <div className="art-glow" />
        <div className="art-ring ring-a" />
        <div className="art-ring ring-b" />
        <CodeCard />
        <div className="floating-chip chip-top"><Code2 size={15} /> Clean code</div>
        <div className="floating-chip chip-bottom"><Sparkles size={15} /> Thoughtful builds</div>
        <div className="art-cross cross-one">+</div>
        <div className="art-cross cross-two">+</div>
      </motion.div>

      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}
