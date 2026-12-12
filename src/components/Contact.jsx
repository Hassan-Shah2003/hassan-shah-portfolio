import { ArrowUpRight, Download, Github, Linkedin, Phone } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { site } from '../data/site.js';

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="page-wrap contact-wrap">
        <div className="contact-orb" />
        <SectionHeading
          number="05"
          eyebrow="HAVE A PROJECT IN MIND?"
          title={<>Let's make<br /><span className="muted-heading">it happen.</span></>}
          description="I'm primarily interested in full-time on-site roles, and I'm also open to remote opportunities and conversations about building useful products."
        />
        <div className="contact-bottom">
          <div>
            <span className="contact-label">GET IN TOUCH</span>
            <a className="contact-email" href={`mailto:${site.email}`}>{site.email}<ArrowUpRight size={22} /></a>
            <p className="email-note"><Phone size={13} /> <a href={site.phone.href}>{site.phone.label}</a></p>
          </div>
          <div className="social-links">
            <a href={site.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
            <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>
            <a href={site.resume} download><Download size={17} /> Resume <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
