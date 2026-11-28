import React, { useEffect, useState } from 'react';
import { profile, about, projects, stack, links } from './data/portfolio';
import activity from './data/activity.json';

// Adds .in to every [data-reveal] block as it scrolls into view; CSS does the stagger.
const useReveal = () =>
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) return els.forEach((el) => el.classList.add('in'));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

const Hero = () => (
  <header className="hero">
    <div className="top">
      <span className="mark">
        EM<i>.</i>
      </span>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
        <a className="btn" href={profile.cv} download="Emmanuel-Manalo-CV.pdf">
          Download CV
        </a>
      </nav>
    </div>
    <h1 className="display">
      <span className="line">
        <span>{profile.first}</span>
      </span>
      <span className="line l2">
        <span>{profile.last}</span>
      </span>
    </h1>
    <figure className="photo">
      <img src={profile.photo} alt="Emmanuel Manalo in a black jacket" width="1333" height="2000" />
    </figure>
    <div className="foot">
      <span className="avail">Open to new projects</span>
      <p>{profile.intro}</p>
      <div className="row">
        <a className="btn" href="#contact">
          Start a project →
        </a>
        <a className="btn ghost" href="#work">
          See the work
        </a>
      </div>
    </div>
  </header>
);

const About = () => (
  <section className="about" id="about" data-reveal>
    <div>
      <h2 className="h2">About me</h2>
      <p className="lead">
        {about.lead[0]}
        <em>{about.lead[1]}</em>
        {about.lead[2]}
      </p>
    </div>
    <div className="side">
      {about.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <dl>
        {about.stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Fragment = ({ ui }) => (
  <div className="ui" aria-hidden="true">
    <div className="h">
      <span>{ui.title}</span>
      <span>{ui.count}</span>
    </div>
    <table>
      <thead>
        <tr>
          {ui.columns.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {ui.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={i}>
                {typeof cell === 'number' ? (
                  <div className="bar">
                    <i style={{ width: `${cell}%` }} />
                  </div>
                ) : (
                  cell
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {ui.note && <p className="note">{ui.note}</p>}
  </div>
);

const Work = () => {
  const [active, setActive] = useState(0);
  const p = projects[active];
  return (
    <section className="work" id="work" data-reveal>
      <div className="work-head">
        <h2 className="h2">Problems I've solved</h2>
        <p>Systems built for real offices, schools and organisations. Each one replaced a spreadsheet, a paper form or a phone call.</p>
      </div>
      <div className="work-grid">
        <ul className="names">
          {projects.map((item, i) => (
            <li key={item.id} className={i === active ? 'on' : undefined}>
              <button
                type="button"
                aria-pressed={i === active}
                aria-controls="preview"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <b>{item.name}</b>
                <span>
                  {item.sector} · {item.year}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <aside className="preview" id="preview" aria-live="polite">
          <div className="shot">
            <Fragment ui={p.ui} />
          </div>
          <div className="body">
            <h3>{p.title}</h3>
            <p>
              <b>Problem:</b> {p.problem}
              <br />
              <b>Built:</b> {p.built}
            </p>
            <div className="tags">
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            {p.link && (
              <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">
                {p.link.label}
              </a>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};

const Stack = () => (
  <section className="stack" id="stack" data-reveal>
    <h2 className="h2">What I build with in 2026</h2>
    <table className="lineup">
      <tbody>
        {stack.map(([area, tools, use]) => (
          <tr key={tools}>
            <td>{area}</td>
            <td>{tools}</td>
            <td>{use}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

const fmtDate = (d, withDay) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: withDay ? 'numeric' : undefined,
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
const isRecent = (d) => Date.parse(activity.builtAt) - Date.parse(d) < 7 * 864e5;

const Activity = () => {
  const rows = activity.projects
    .map((a) => ({ ...a, project: projects.find((p) => p.id === a.id) }))
    .filter((a) => a.project)
    .slice(0, 4);
  return (
    <section className="live" id="activity" data-reveal>
      <div className="cols">
        <div>
          <h2 className="h2">Shipping right now</h2>
          <p>My commits on client systems, counted from GitHub each time the site is built. Code stays private; only the numbers are shown.</p>
          <span className="pulse">Last count: {fmtDate(activity.builtAt, true)}</span>
        </div>
        <ul className="repos">
          {rows.map(({ id, commits, lastPush, project }) => (
            <li key={id}>
              <b>{project.name}</b>
              <p>{project.summary}</p>
              <div className="meta">
                <span>{commits.toLocaleString('en-US')} commits</span>
                <span>{isRecent(lastPush) ? 'this week' : fmtDate(lastPush)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Contact = () => (
  <section className="contact" id="contact" data-reveal>
    <h2 className="h2">Let's work together</h2>
    <a className="big" href={`mailto:${profile.email}`}>
      {profile.email}
    </a>
    <p>Tell me what the app needs to do. I reply within one to two days.</p>
    <div className="links">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
          {l.label} <span>{l.detail} →</span>
        </a>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <div className="cols">
      <ul>
        <li>Based in</li>
        {profile.location.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <ul>
        <li>Pages</li>
        <li><a href="#work">Work</a></li>
        <li><a href="#stack">Stack</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <ul>
        <li>Social</li>
        {links.slice(0, 2).map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          </li>
        ))}
      </ul>
      <ul>
        <li>Status</li>
        <li>Open to projects</li>
        <li>Replies in 1–2 days</li>
      </ul>
    </div>
    <svg viewBox="0 0 1000 118" role="img" aria-label="Emmanuel Manalo">
      <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs">
        EMMANUEL MANALO
      </text>
    </svg>
    <div className="legal">
      <span>© {new Date().getFullYear()} Emmanuel Manalo</span>
      <span>Built with React</span>
    </div>
  </footer>
);

const App = () => {
  useReveal();
  return (
    <>
      <Hero />
      <main>
        <About />
        <Work />
        <Stack />
        <Activity />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
