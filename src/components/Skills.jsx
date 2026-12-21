import { useState } from 'react';
import {
  SiReact, SiNextdotjs, SiRedux, SiReactquery, SiReactrouter, SiJavascript,
  SiTypescript, SiHtml5, SiCss, SiTailwindcss, SiVuedotjs, SiAngular, SiVite,
  SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiMysql, SiJsonwebtokens,
  SiFirebase, SiJest, SiVitest, SiTestinglibrary, SiDocker, SiGithubactions,
  SiGit, SiGithub, SiNetlify, SiPostman,
} from 'react-icons/si';
import { FaAws, FaDatabase, FaBrain, FaCloud, FaServer, FaCode, FaRobot } from 'react-icons/fa';
import { SKILLS } from '../data.js';

// skill name -> [icon, brand color]
const ICONS = {
  React: [SiReact, '#61dafb'],
  'Next.js': [SiNextdotjs, '#ffffff'],
  'Redux Toolkit': [SiRedux, '#764abc'],
  'TanStack Query': [SiReactquery, '#ff4154'],
  Zustand: [FaCode, '#cbd5e1'],
  'React Router': [SiReactrouter, '#f44250'],
  JavaScript: [SiJavascript, '#f7df1e'],
  TypeScript: [SiTypescript, '#3178c6'],
  HTML: [SiHtml5, '#e34f26'],
  CSS: [SiCss, '#1572b6'],
  'Tailwind CSS': [SiTailwindcss, '#38bdf8'],
  'Vue.js': [SiVuedotjs, '#42b883'],
  Angular: [SiAngular, '#dd0031'],
  Vite: [SiVite, '#a855f7'],
  'Node.js': [SiNodedotjs, '#5fa04e'],
  'Express.js': [SiExpress, '#cbd5e1'],
  'REST APIs': [FaServer, '#a78bfa'],
  JWT: [SiJsonwebtokens, '#d946ef'],
  Microservices: [FaServer, '#a78bfa'],
  Firebase: [SiFirebase, '#ffca28'],
  MongoDB: [SiMongodb, '#47a248'],
  Mongoose: [SiMongoose, '#880000'],
  MySQL: [SiMysql, '#4479a1'],
  SQL: [FaDatabase, '#a78bfa'],
  Jest: [SiJest, '#c21325'],
  Vitest: [SiVitest, '#6da733'],
  'React Testing Library': [SiTestinglibrary, '#e33332'],
  Docker: [SiDocker, '#2496ed'],
  'CI/CD': [SiGithubactions, '#2088ff'],
  'GitHub Actions': [SiGithubactions, '#2088ff'],
  Git: [SiGit, '#f05032'],
  GitHub: [SiGithub, '#ffffff'],
  Netlify: [SiNetlify, '#32e6e2'],
  Postman: [SiPostman, '#ff6c37'],
  Azure: [FaCloud, '#0078d4'],
  AWS: [FaAws, '#ff9900'],
  LLM: [FaBrain, '#a78bfa'],
  RAG: [FaBrain, '#a78bfa'],
  Claude: [FaRobot, '#d97757'],
  ChatGPT: [FaRobot, '#10a37f'],
  Cursor: [FaCode, '#cbd5e1'],
};

function Chip({ name }) {
  const [Icon, color] = ICONS[name] || [FaCode, '#a78bfa'];
  const [pop, setPop] = useState(false);
  return (
    <span
      className={`chip ${pop ? 'pop' : ''}`}
      onClick={() => setPop(true)}
      onAnimationEnd={() => setPop(false)}
    >
      <Icon className="chip-ic" style={{ color }} />
      {name}
    </span>
  );
}

function SkillCard({ group, items }) {
  const [clicked, setClicked] = useState(false);
  return (
    <div
      className={`skill-card reveal ${clicked ? 'clicked' : ''}`}
      onClick={() => setClicked(true)}
      onAnimationEnd={() => setClicked(false)}
    >
      <h3 className="skill-group">{group}</h3>
      <div className="chip-wrap">
        {items.map((it) => (
          <Chip key={it} name={it} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <h2 className="section-title reveal" style={{ justifyContent: 'center' }}>
          <span className="st-num">02.</span> Skills &amp; Tech
        </h2>
        <p className="section-lead reveal">
          Technologies I’ve been building with across 6 years of work.
        </p>

        <div className="skills-grid">
          {SKILLS.map((g) => (
            <SkillCard key={g.group} group={g.group} items={g.items} />
          ))}
        </div>
      </div>
    </section>
  );
}
