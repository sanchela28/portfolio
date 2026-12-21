import { useState } from 'react';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi';
import { PROFILE } from '../data.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ email: '', name: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!form.email.trim()) er.email = 'Email is required.';
    else if (!EMAIL_RE.test(form.email.trim())) er.email = 'Enter a valid email address.';
    if (!form.name.trim()) er.name = 'Please enter your name.';
    if (!form.subject.trim()) er.subject = 'Please add a subject.';
    if (!form.message.trim()) er.message = 'Please write a message.';
    else if (form.message.trim().length < 10) er.message = 'Message is a bit short (min 10 chars).';
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    // No backend — open the user's mail client pre-filled.
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href =
      `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ email: '', name: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact">
        <h2 className="section-title reveal" style={{ justifyContent: 'center' }}>
          <span className="st-num">06.</span> Contact
        </h2>
        <p className="section-lead reveal">
          Feel free to reach out for any questions or opportunities!
        </p>

        <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
          <h3 className="cf-title">Email Me 🚀</h3>

          <div className="cf-field">
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={set('email')}
              className={errors.email ? 'err' : ''}
            />
            {errors.email && <span className="cf-error">{errors.email}</span>}
          </div>

          <div className="cf-field">
            <input
              type="text"
              placeholder="Your Full Name"
              value={form.name}
              onChange={set('name')}
              className={errors.name ? 'err' : ''}
            />
            {errors.name && <span className="cf-error">{errors.name}</span>}
          </div>

          <div className="cf-field">
            <input
              type="text"
              placeholder="Subject"
              value={form.subject}
              onChange={set('subject')}
              className={errors.subject ? 'err' : ''}
            />
            {errors.subject && <span className="cf-error">{errors.subject}</span>}
          </div>

          <div className="cf-field">
            <textarea
              rows={5}
              placeholder="Message"
              value={form.message}
              onChange={set('message')}
              className={errors.message ? 'err' : ''}
            />
            {errors.message && <span className="cf-error">{errors.message}</span>}
          </div>

          <button type="submit" className="cf-send">Send</button>
          {sent && <p className="cf-ok">✓ Opening your email app — thanks for reaching out!</p>}
        </form>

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
