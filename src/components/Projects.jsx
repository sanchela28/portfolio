import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import { PROJECTS } from '../data.js';

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="st-num">04.</span> Projects
        </h2>

        <div className="proj-grid">
          {PROJECTS.map((p) => (
            <article className={`proj-card reveal ${p.featured ? 'featured' : ''}`} key={p.name}>
              <div className="proj-top">
                <FiFolder className="proj-folder" />
                <div className="proj-links">
                  {p.source && (
                    <a href={p.source} target="_blank" rel="noreferrer" aria-label="Source code">
                      <FiGithub />
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live site">
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="proj-name">
                {p.name}
                {p.featured && <span className="proj-badge">Live</span>}
              </h3>
              <p className="proj-blurb">{p.blurb}</p>

              <div className="proj-tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
