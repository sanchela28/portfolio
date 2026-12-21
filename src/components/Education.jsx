import { FiAward } from 'react-icons/fi';
import { EDUCATION } from '../data.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="st-num">05.</span> Education
        </h2>

        <div className="edu-grid">
          {EDUCATION.map((e) => (
            <div className="edu-card reveal" key={e.title}>
              <FiAward className="edu-ic" />
              <div>
                <h3>{e.title}</h3>
                <p className="edu-org">
                  {e.org && <span>{e.org} · </span>}
                  {e.detail}
                </p>
                <span className="edu-period">{e.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
