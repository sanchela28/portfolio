import { EXPERIENCE } from '../data.js';
import profile from '../assets/profile.jpg';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title reveal" style={{ justifyContent: 'center' }}>
          <span className="st-num">03.</span> Experience
        </h2>
        <p className="section-lead reveal">
          My work experience as a developer across different companies and projects.
        </p>

        <div className="timeline2">
          {EXPERIENCE.map((job) => (
            <div className="tl2-item reveal" key={job.company + job.period}>
              <div className="tl2-card">
                <div className="tl2-head">
                  <span className="tl2-avatar">
                    <img src={profile} alt="" />
                  </span>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="tl2-company">{job.company} · {job.place}</p>
                    <span className="tl2-period-sm">{job.period}</span>
                  </div>
                </div>

                <ul>
                  {job.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>

                <div className="tl2-skills">
                  <span className="tl2-skills-label">Skills</span>
                  {job.skills.map((s) => (
                    <span className="tl2-skill" key={s}>{s}</span>
                  ))}
                </div>
              </div>

              <span className="tl2-dot" aria-hidden="true">
                <img src={profile} alt="" />
              </span>

              <div className="tl2-date">{job.period}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
