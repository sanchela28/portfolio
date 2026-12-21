import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi';
import { PROFILE } from '../data.js';

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container contact">
        <h2 className="section-title reveal">
          <span className="st-num">06.</span> Get in touch
        </h2>

        <p className="contact-lead reveal">
          I’m open to MERN / full-stack roles. The fastest way to reach me is email — I reply quickly.
        </p>

        <a className="btn-primary big reveal" href={`mailto:${PROFILE.email}`}>
          <FiMail /> Say hello
        </a>

        <div className="contact-cards reveal">
          <a className="contact-card" href={`mailto:${PROFILE.email}`}>
            <FiMail /> <span>{PROFILE.email}</span>
          </a>
          <a className="contact-card" href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}>
            <FiPhone /> <span>{PROFILE.phone}</span>
          </a>
          <a className="contact-card" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin /> <span>linkedin.com/in/sanchela</span>
          </a>
          <a className="contact-card" href={PROFILE.github} target="_blank" rel="noreferrer">
            <FiGithub /> <span>github.com/sanchela28</span>
          </a>
          <div className="contact-card">
            <FiMapPin /> <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
