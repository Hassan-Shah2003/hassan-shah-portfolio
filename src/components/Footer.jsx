import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer page-wrap">
      <a href="#home" className="footer-brand">h<span>.</span></a>
      <span>Designed & built by {site.name}.</span>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {new Date().getFullYear()} {site.name.toUpperCase()}</span>
    </footer>
  );
}
