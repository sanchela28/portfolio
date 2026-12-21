import { useEffect, useState } from 'react';
import { FiLinkedin, FiGithub, FiDownload, FiMapPin } from 'react-icons/fi';
import { PROFILE } from '../data.js';
import profile from '../assets/profile.jpg';

// Typewriter effect that cycles through the roles.
function useTypewriter(words, { type = 90, pause = 1600, erase = 45 } = {}) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) {
      t = setTimeout(() => setDel(true), pause);
    } else if (del && text === '') {
      setDel(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(() => {
        setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }, del ? erase : type);
    }
    return () => clearTimeout(t);
  }, [text, del, i, words, type, pause, erase]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(PROFILE.roles);

  return (
    <section id="top" className="hero">
      <div className="hero-grid">
        <div className="hero-text reveal">
          <p className="hero-hi">Hi, I am</p>
          <h1 className="hero-name">{PROFILE.name}</h1>
          <h2 className="hero-role">
            I am a <span className="grad">{role}</span>
            <span className="caret">|</span>
          </h2>
          <p className="hero-sub">{PROFILE.summary}</p>

          <div className="hero-meta">
            <span><FiMapPin /> {PROFILE.location}</span>
          </div>

          <div className="hero-cta">
            <a className="btn-primary" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin /> Check LinkedIn
            </a>
            <a className="btn-ghost" href={PROFILE.resume} download>
              <FiDownload /> Download Résumé
            </a>
            <a className="btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
              <FiGithub /> GitHub
            </a>
          </div>
        </div>

        <div className="hero-photo reveal">
          <div className="photo-ring">
            <img src={profile} alt="Shubham Sanchela" />
          </div>
          <div className="photo-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
