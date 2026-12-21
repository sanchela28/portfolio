import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';
import { PROFILE } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-logo">Shubham<span>.dev</span></span>
        <div className="footer-social">
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email"><FiMail /></a>
        </div>
        <span className="footer-note">
          Built with React &amp; Vite · © {new Date().getFullYear()} {PROFILE.name}
        </span>
      </div>
    </footer>
  );
}
