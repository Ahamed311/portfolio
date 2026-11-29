import { useState } from "react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Reveal, FadeIn, SplitText, ease } from "./motion.jsx";
import { profile, nav, ticker, about, skills, qualities, projects, journey } from "./data.js";

const romans = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];

/** Fait défiler en douceur jusqu'à une ancre (#section). */
function scrollToHash(e, href) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  const target = href === "#accueil" ? 0 : document.querySelector(href);
  if (window.__lenis) window.__lenis.scrollTo(target, { offset: -72, duration: 1.2 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else target?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", href);
}

function AnchorLink({ href, children, ...rest }) {
  return (
    <a href={href} onClick={(e) => scrollToHash(e, href)} {...rest}>
      {children}
    </a>
  );
}

function ExternalLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

/* ---------------- Navigation ---------------- */
function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Se cache quand on descend, réapparaît quand on remonte.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
  });

  return (
    <motion.header
      className="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: hidden ? "-100%" : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease }}
    >
      <div className="nav-inner container">
        <AnchorLink href="#accueil" className="logo">
          <span className="logo-mark" aria-hidden="true">✳</span>
          {profile.name}
        </AnchorLink>
        <nav className="nav-links" aria-label="Navigation principale">
          {nav.map((item) => (
            <AnchorLink key={item.href} href={item.href} className="nav-link">
              {item.label}
            </AnchorLink>
          ))}
          <AnchorLink href="#contact" className="btn btn-primary btn-sm">
            Contact
          </AnchorLink>
        </nav>
      </div>
      <motion.div className="progress" style={{ scaleX: progress }} />
    </motion.header>
  );
}

/* ---------------- Introduction ---------------- */
function Intro() {
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 600], [0, -80]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.2]);

  return (
    <section id="accueil" className="intro">
      <motion.div className="container intro-inner" style={{ opacity: fade }}>
        <FadeIn delay={0.1} y={12} className="badge">
          <span className="badge-dot" />
          {profile.availability}
        </FadeIn>
        <motion.div style={{ y: nameY }}>
          <SplitText text={profile.name} delay={0.2} className="display" />
          <FadeIn delay={0.8} y={20} as="p" className="role">
            {profile.role}
          </FadeIn>
        </motion.div>
        <FadeIn delay={1.0} y={20} as="p" className="lead intro-text">
          {profile.intro}
        </FadeIn>
        <FadeIn delay={1.15} y={20} className="ctas">
          <AnchorLink href="#contact" className="btn btn-primary">
            Me contacter
          </AnchorLink>
          <AnchorLink href="#projets" className="btn btn-outline">
            Voir mes projets
          </AnchorLink>
        </FadeIn>
      </motion.div>
    </section>
  );
}

/* ---------------- Bandeau défilant ---------------- */
function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker" aria-label="Technologies">
      <div className="ticker-track">
        {items.map((word, i) => (
          <span key={i} className="ticker-item" aria-hidden={i >= ticker.length}>
            {word}
            <span className="ticker-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- En-tête de section ---------------- */
function SectionHead({ num, label, title }) {
  return (
    <Reveal className="section-head">
      <p className="label">
        {num} — {label}
      </p>
      <h2 className="h2">{title}</h2>
    </Reveal>
  );
}

/* ---------------- À propos ---------------- */
function About() {
  return (
    <section id="apropos" className="section">
      <div className="container about">
        <div className="about-text">
          <Reveal className="section-head">
            <p className="label">01 — À propos</p>
            <h2 className="h2">{about.title}</h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} as="p" delay={0.1 + i * 0.1} className="lead">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="facts">
          {about.facts.map(([k, v]) => (
            <div key={k} className="fact">
              <p className="label muted">{k}</p>
              <p className="fact-value">{v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Compétences ---------------- */
function Skills() {
  return (
    <section id="competences" className="section">
      <div className="container stack-xl">
        <SectionHead num="02" label="Compétences" title="Ce que je sais faire." />
        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="card skill-card">
              <div>
                <p className="numeral">{romans[i]}</p>
                <h3 className="h3">{s.title}</h3>
                <p className="body">{s.desc}</p>
              </div>
              <ul className="tags">
                {s.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="qualities">
          <span className="muted">Qualités :</span>
          {qualities.map((q) => (
            <span key={q} className="tag tag-strong">{q}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Projets ---------------- */
function Projects() {
  return (
    <section id="projets" className="section">
      <div className="container stack-xl">
        <SectionHead num="03" label="Projets" title="Projets sélectionnés." />
        <div className="projects">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} as="article" className="card project">
              <p className="project-num">{String(i + 1).padStart(2, "0")}</p>
              <div className="project-body">
                <p className="label muted">{p.kind}</p>
                <h3 className="h3">{p.title}</h3>
                <p className="body project-desc">{p.desc}</p>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {p.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href} className="text-link">
                      {l.label} <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="more">
          D'autres projets sont sur mon GitHub :{" "}
          <ExternalLink href={profile.github} className="text-link">
            {profile.githubLabel} ↗
          </ExternalLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Parcours ---------------- */
function Journey() {
  return (
    <section id="parcours" className="section">
      <div className="container stack-xl">
        <SectionHead num="04" label="Parcours" title="Formation et expérience." />
        <ol className="timeline">
          {journey.map((j, i) => (
            <Reveal key={j.title} as="li" delay={i * 0.08} className="step">
              <p className="label">{j.years}</p>
              <div>
                <h3 className="h3">{j.title}</h3>
                <p className="org">{j.org}</p>
                <p className="body">{j.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const cards = [
    ["E-mail", profile.email, `mailto:${profile.email}`],
    ["WhatsApp", profile.phoneDisplay, profile.whatsapp],
    ["Téléphone", profile.phoneDisplay, `tel:${profile.phone}`],
  ];
  return (
    <section id="contact" className="section contact">
      <div className="container stack-xl">
        <Reveal className="section-head">
          <p className="label">05 — Contact</p>
          <h2 className="display-2">Construisons quelque chose ensemble.</h2>
          <a href={`mailto:${profile.email}`} className="mail">
            {profile.email}
          </a>
        </Reveal>
        <div className="contact-grid">
          {cards.map(([k, v, href], i) => (
            <Reveal key={k} delay={i * 0.08}>
              <a
                href={href}
                className="card contact-card"
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="label muted">{k} ↗</span>
                <span className="fact-value">{v}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Conçu et codé avec React &amp; Motion · Bénin</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Intro />
        <Ticker />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
