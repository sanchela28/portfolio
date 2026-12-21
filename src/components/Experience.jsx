import { EXPERIENCE } from '../data.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="st-num">03.</span> Experience
        </h2>

        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <div className="tl-item reveal" key={job.company + job.period}>
              <div className="tl-dot" aria-hidden="true" />
              <div className="tl-card">
                <div className="tl-head">
                  <h3>
                    {job.role} <span className="tl-company">· {job.company}</span>
                  </h3>
                  <span className="tl-period">{job.period}</span>
                </div>
                <p className="tl-place">{job.place}</p>
                <ul>
                  {job.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
