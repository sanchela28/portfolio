import { useEffect, useState } from 'react';
import { FiGithub, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '../data.js';

const LINKS = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-logo">
          Shubham<span>.dev</span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a className="btn-outline" href={PROFILE.github} target="_blank" rel="noreferrer">
            <FiGithub /> GitHub
          </a>
          <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
