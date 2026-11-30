import React, { useEffect, useRef, useState } from 'react';
import { profile, about, projects, help, links, featuredCount, testimonials, tools, process, chat } from './data/portfolio';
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

const Nav = ({ label }) => (
  <nav aria-label={label}>
    <a href="#work">Work</a>
    <a href="#help">How I help</a>
    <a href="#how">Process</a>
    <a href="#contact">Contact</a>
    <a className="btn" href={profile.cv} download="Emmanuel-Manalo-CV.pdf">
      Download CV
    </a>
  </nav>
);

const Mark = () => (
  <a className="mark" href="#top">
    EM<i>.</i>
    <span className="sr"> Emmanuel Manalo, back to top</span>
  </a>
);

const Eyebrow = ({ n, children }) => (
  <span className="eyebrow">
    <b>{n}</b> {children}
  </span>
);

// Slim bar that slides in once the hero's own nav has scrolled away.
const StickyBar = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const top = document.querySelector('.hero .top');
    if (!top || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    io.observe(top);
    return () => io.disconnect();
  }, []);
  return (
    <div className={show ? 'stickybar on' : 'stickybar'} inert={!show}>
      <Mark />
      <Nav label="Sticky" />
    </div>
  );
};

const Hero = () => (
  <header className="hero" id="top">
    <div className="top">
      <Mark />
      <Nav label="Main" />
    </div>
    <div className="copy">
      <h1 className="display">
        <span className="line">
          <span>{profile.first}</span>
        </span>{' '}
        <span className="line l2">
          <span>{profile.last}</span>
        </span>
      </h1>
      <div className="foot">
        <span className="avail">Open to new projects</span>
        <p className="claim">
          I turn spreadsheets into <em>systems people use</em>
        </p>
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
    </div>
    <figure className="photo">
      <img src={profile.photo} alt="Emmanuel Manalo in a black jacket" width="700" height="1050" />
    </figure>
  </header>
);

const About = () => (
  <section className="about" id="about" data-reveal>
    <div>
      <Eyebrow n="01">About</Eyebrow>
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
      <div className="tools">
        <span>Built with</span>
        <ul>
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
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
  const [all, setAll] = useState(false);
  const p = projects[active];
  const shown = all ? projects : projects.slice(0, featuredCount);
  const hidden = projects.length - featuredCount;
  return (
    <section className="work" id="work" data-reveal>
      <div className="work-head">
        <div>
          <Eyebrow n="02">Work</Eyebrow>
          <h2 className="h2">Problems I've solved</h2>
        </div>
        <p>Systems built for real offices, schools and organisations. Each one replaced a spreadsheet, a paper form or a phone call.</p>
      </div>
      <div className="work-grid">
        <ul className="names" id="names">
          {shown.map((item, i) => (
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
          {hidden > 0 && (
            <li className="more">
              <button
                type="button"
                aria-expanded={all}
                aria-controls="names"
                onClick={() => {
                  if (all && active >= featuredCount) setActive(0);
                  setAll(!all);
                }}
              >
                {all ? 'Show fewer' : `Show all ${projects.length} projects`} <span aria-hidden="true">{all ? '↑' : '↓'}</span>
              </button>
            </li>
          )}
        </ul>
        <aside className="preview" id="preview" aria-live="polite">
          <div className={p.screenshot ? 'shot real' : 'shot'}>
            {p.screenshot ? (
              <>
                <img src={p.screenshot.src} alt={p.screenshot.alt} loading="lazy" />
                <span className="tag">Real screen · training data</span>
              </>
            ) : (
              <Fragment ui={p.ui} />
            )}
          </div>
          <div className="body">
            <h3>{p.title}</h3>
            {p.stack && <p className="stackline">{p.stack}</p>}
            <p>
              <b>Problem:</b> {p.problem}
              <br />
              <b>Built:</b> {p.built}
            </p>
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

const Help = () => (
  <section className="stack" id="help" data-reveal>
    <div className="intro">
      <Eyebrow n="04">Services</Eyebrow>
      <h2 className="h2">What I can help with</h2>
      <p>If your team retypes the same data, chases approvals in chat or waits on a spreadsheet, one of these fits.</p>
    </div>
    <ol className="svc">
      {help.map(([what, detail], i) => (
        <li key={what}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{what}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ol>
  </section>
);

const HowIWork = () => (
  <section className="how" id="how" data-reveal>
    <div className="intro">
      <Eyebrow n="05">Process</Eyebrow>
      <h2 className="h2">How working with me goes</h2>
      <p>I take on a limited number of projects at a time, so each one gets my full attention.</p>
    </div>
    <ol className="cards steps">
      {process.steps.map(([title, text], i) => (
        <li key={title}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
    <div className="typical">
      <h3>Typical timelines</h3>
      <dl>
        {process.examples.map(([what, time]) => (
          <div key={what}>
            <dt>{what}</dt>
            <dd>{time}</dd>
          </div>
        ))}
      </dl>
      <p className="price">{process.price}</p>
    </div>
  </section>
);

// Renders nothing until real quotes are added in data/portfolio.js.
// Quote slider: native scroll-snap (swipe/trackpad), arrows only when there are 2+ quotes, no auto-rotate.
const Quotes = () => {
  const track = useRef(null);
  const [at, setAt] = useState(0);
  const n = testimonials.length;
  if (!n) return null;
  const go = (step) => {
    const el = track.current;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: step * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  };
  const onScroll = () => setAt(Math.round(track.current.scrollLeft / track.current.clientWidth));
  return (
    <section className="quotes" id="quotes" aria-labelledby="quotes-h" data-reveal>
      <div className="qhead">
        <Eyebrow n="03">Clients</Eyebrow>
        {n > 1 && (
          <div className="qnav">
            <span aria-live="polite">
              {at + 1} / {n}
            </span>
            <button type="button" onClick={() => go(-1)} disabled={at === 0} aria-label="Previous quote">
              ←
            </button>
            <button type="button" onClick={() => go(1)} disabled={at === n - 1} aria-label="Next quote">
              →
            </button>
          </div>
        )}
      </div>
      <h2 id="quotes-h" className="sr">What clients say</h2>
      <ul className="track" ref={track} onScroll={onScroll} tabIndex={n > 1 ? 0 : undefined} aria-label="Client quotes">
        {testimonials.map((t, i) => (
          <li key={t.quote} aria-label={`Quote ${i + 1} of ${n}`}>
            <blockquote>“{t.quote}”</blockquote>
            <p>
              <b>{t.name}</b> · {t.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

const fmtDate = (d, withDay) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: withDay ? 'numeric' : undefined,
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
// The daily refresh can stop (missing secrets, failed job). Once the data is a week old,
// hide the count date and stop saying "this week", so the page never shows stale freshness.
const fresh = Date.now() - Date.parse(activity.builtAt) < 7 * 864e5;
const isRecent = (d) => fresh && Date.parse(activity.builtAt) - Date.parse(d) < 7 * 864e5;

const Activity = () => {
  const rows = activity.projects
    .map((a) => ({ ...a, project: projects.find((p) => p.id === a.id) }))
    .filter((a) => a.project)
    .slice(0, 4);
  return (
    <section className="live" id="activity" data-reveal>
      <div className="cols">
        <div>
          <Eyebrow n="06">Live</Eyebrow>
          <h2 className="h2">Shipping right now</h2>
          <p>Systems I am working on for clients now, with the number of updates I have delivered to each. The work itself stays private.</p>
          {fresh && <span className="pulse">Last count: {fmtDate(activity.builtAt, true)}</span>}
        </div>
        <ul className="repos">
          {rows.map(({ id, commits, lastPush, project }) => (
            <li key={id}>
              <b>{project.name}</b>
              <p>{project.summary}</p>
              <div className="meta">
                <span>{commits.toLocaleString('en-US')} updates</span>
                <span>{isRecent(lastPush) ? 'this week' : fmtDate(lastPush)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

// For visitors without a mail app set up (common on work laptops).
const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {copied ? 'Copied ✓' : 'Copy'}
    </button>
  );
};

// Current time in San Pablo City, refreshed every 30s.
const manilaTime = () =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });
const useManilaTime = () => {
  const [t, setT] = useState(manilaTime);
  useEffect(() => {
    const id = setInterval(() => setT(manilaTime()), 30000);
    return () => clearInterval(id);
  }, []);
  return t;
};

const Footer = () => {
  const time = useManilaTime();
  return (
    <footer id="contact">
      <div className="panel" data-reveal>
        <div className="pitch">
          <span className="avail">Open to new projects</span>
          <h2 className="h2">Got a spreadsheet that should be an app?</h2>
          <p>Tell me what the app needs to do. I reply within one to two days.</p>
          <a className="btn dark" href={`mailto:${profile.email}`}>
            Start a project →
          </a>
        </div>
        <dl>
          <div>
            <dt>Email</dt>
            <dd className="email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail />
            </dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>{time} in {profile.location[0]}</dd>
          </div>
          <div>
            <dt>Replies</dt>
            <dd>Within one to two days</dd>
          </div>
          <div>
            <dt>Chat</dt>
            <dd className="chat">
              {chat.map((c) => (
                <a key={c.label} href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  {c.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
      <div className="legal">
        <span className="mark">EM.</span>
        <span>© {new Date().getFullYear()} Emmanuel Manalo · {profile.location.join(', ')}</span>
        <nav aria-label="Elsewhere">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
          <a href="#top">Top ↑</a>
        </nav>
      </div>
    </footer>
  );
};

const App = () => {
  useReveal();
  return (
    <>
      <StickyBar />
      <Hero />
      <main>
        <About />
        <Work />
        <Quotes />
        <Help />
        <HowIWork />
        <Activity />
      </main>
      <Footer />
    </>
  );
};

export default App;
