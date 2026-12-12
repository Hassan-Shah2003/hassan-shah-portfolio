import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, site } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <a href="#home" className="brand" aria-label={`${site.name} home`}>
        <span className="brand-mark">h<span>.</span></span>
        <span>
          {site.name.toUpperCase()}
          <small>FULL-STACK DEVELOPER</small>
        </span>
      </a>
      <nav className={open ? 'nav-open' : ''}>
        {navItems.map(([label, href]) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={close}>
          Let's talk <ArrowUpRight size={14} />
        </a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
