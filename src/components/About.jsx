import { FiCheckCircle } from 'react-icons/fi';
import { ABOUT_POINTS, STATS } from '../data.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="st-num">01.</span> About me
        </h2>

        <div className="about-grid">
          <div className="about-text reveal">
            {ABOUT_POINTS.map((p, i) => (
              <p key={i} className="about-point">
                <FiCheckCircle className="about-ic" /> <span>{p}</span>
              </p>
            ))}
          </div>

          <div className="stats reveal">
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-val grad">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
