import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  Globe2,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  DIFFERENTIATORS,
  DOORS,
  PROFILE,
  TOOLKIT,
} from './data/portfolioData';
import DoorsSection from './components/DoorsSection';
import DoorInterior from './components/DoorInterior';
import TimelineSection from './components/TimelineSection';
import ServicesPage from './components/ServicesPage';
import ProjectsPage from './components/ProjectsPage';
import ContactPage from './components/ContactPage';
import './App.css';

function usePakistanTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [contactTopic, setContactTopic] = useState('');
  const [openDoorId, setOpenDoorId] = useState(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const pktTime = usePakistanTime();

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const navigatePage = (page, topic = '') => {
    setMobileMenu(false);
    setOpenDoorId(null);
    if (page === 'contact') {
      setContactTopic(topic);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    setMobileMenu(false);
    if (openDoorId || activePage !== 'home') {
      setOpenDoorId(null);
      setActivePage('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenDoor = (doorId) => {
    setMobileMenu(false);
    setActivePage('home');
    setOpenDoorId(doorId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseDoor = () => {
    setOpenDoorId(null);
    setActivePage('home');
    setTimeout(() => {
      document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="portfolio-root">
      <div className="ambient-noise" aria-hidden="true" />

      <header className="top-navbar">
        <div className="nav-inner">
          <nav className="nav-links" aria-label="Primary">
            <button
              type="button"
              className={!openDoorId && activePage === 'home' ? 'is-active' : ''}
              onClick={() => navigatePage('home')}
            >
              Home
            </button>
            {DOORS.map((door) => (
              <button
                key={door.id}
                type="button"
                className={openDoorId === door.id ? 'is-active' : ''}
                onClick={() => handleOpenDoor(door.id)}
              >
                {door.navLabel}
              </button>
            ))}
            <button
              type="button"
              className={!openDoorId && activePage === 'services' ? 'is-active' : ''}
              onClick={() => navigatePage('services')}
            >
              Services
            </button>
            <button
              type="button"
              className={!openDoorId && activePage === 'projects' ? 'is-active' : ''}
              onClick={() => navigatePage('projects')}
            >
              Projects
            </button>
            <button
              type="button"
              className={!openDoorId && activePage === 'contact' ? 'is-active' : ''}
              onClick={() => navigatePage('contact')}
            >
              Contact
            </button>
          </nav>

          <div className="nav-meta">
            <span>
              <b>Location:</b> {PROFILE.location}
            </span>
            {pktTime && <span className="nav-clock">{pktTime} PKT</span>}
          </div>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <button type="button" onClick={() => navigatePage('home')}>
                Home
              </button>
              {DOORS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => handleOpenDoor(door.id)}
                >
                  {door.navLabel}
                </button>
              ))}
              <button type="button" onClick={() => navigatePage('services')}>
                Services
              </button>
              <button type="button" onClick={() => navigatePage('projects')}>
                Projects
              </button>
              <button type="button" onClick={() => navigatePage('contact')}>
                Contact
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">
        {openDoorId ? (
          <DoorInterior
            key={`door-${openDoorId}`}
            doorId={openDoorId}
            onBack={handleCloseDoor}
            onSelectDoor={handleOpenDoor}
            onStartProject={(projectName) => navigatePage('contact', projectName || '')}
          />
        ) : activePage === 'services' ? (
          <ServicesPage
            key="services-page"
            onBack={() => navigatePage('home')}
            onGoProjects={() => navigatePage('projects')}
            onGoContact={(serviceTitle) => navigatePage('contact', serviceTitle || '')}
          />
        ) : activePage === 'projects' ? (
          <ProjectsPage
            key="projects-page"
            onBack={() => navigatePage('home')}
            onGoServices={() => navigatePage('services')}
            onGoContact={() => navigatePage('contact')}
          />
        ) : activePage === 'contact' ? (
          <ContactPage
            key="contact-page"
            initialTopic={contactTopic}
            onBack={() => navigatePage('home')}
          />
        ) : (
          <motion.main
            key="home-main"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            {/* HERO SECTION */}
            <section id="home" className="hero-section">
              <div className="section-container hero-grid">
                <motion.div
                  className="hero-left"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="hero-eyebrow">
                    <span className="status-dot" />
                    <span>Open to AI Engineering &amp; Freelance</span>
                  </div>

                  <h1 className="hero-title">
                    Hi, I&apos;m {PROFILE.name}.
                    <br />
                    <span className="hero-title-muted">I am a</span>
                  </h1>

                  <div className="role-pill-wrap">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={PROFILE.roles[roleIndex]}
                        className="role-pill"
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                      >
                        {PROFILE.roles[roleIndex]}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="hero-bio">
                    AI/ML Engineer with 2+ years of experience building Agentic AI,
                    evaluated LLM &amp; RAG systems (LangSmith, DeepEval, RAGAS), and
                    production FastAPI + Docker applications.
                  </p>

                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="pill-cta"
                      onClick={() => navigatePage('contact')}
                    >
                      Start a project <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="link-cta"
                      onClick={() => navigatePage('projects')}
                    >
                      See my work
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  className="hero-right"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                >
                  <div
                    className="portrait-card"
                    onClick={() => scrollToSection('story')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToSection('story');
                      }
                    }}
                  >
                    <img src={PROFILE.photo} alt={PROFILE.fullName} />
                    <div className="portrait-scrim" />
                  </div>
                </motion.div>
              </div>

              <div className="hero-bottom-bar">
                <div className="section-container hero-bottom-inner">
                  <span>AVAILABLE FOR WORK</span>
                  <span>AGENTIC AI · FULL-STACK · MLOPS</span>
                  <button
                    type="button"
                    className="scroll-link"
                    onClick={() => scrollToSection('doors')}
                  >
                    SCROLL TO EXPLORE ↓
                  </button>
                </div>
              </div>
            </section>

            {/* DOORS SECTION */}
            <DoorsSection onOpenDoor={handleOpenDoor} />

            {/* WHAT SETS ME APART SECTION */}
            <section className="diff-section">
              <div className="section-container">
                <div className="diff-header">
                  <span className="section-kicker">WHY WORK WITH ME</span>
                  <h2>Beyond basic AI wrappers</h2>
                  <p>
                    Most AI projects stop at a prompt. I engineer evaluated, traced, and
                    guarded systems with full-stack ownership.
                  </p>
                </div>
                <div className="diff-grid">
                  {DIFFERENTIATORS.map((item) => (
                    <article key={item.num} className="diff-card">
                      <div className="diff-top">
                        <span className="diff-num">{item.num}</span>
                        <span className="diff-tag">{item.tag}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <div className="diff-tools">
                        {item.tools.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* TIMELINE STORY SECTION */}
            <TimelineSection />

            {/* COMPACT TOOLKIT STRIP */}
            <section className="toolkit-section">
              <div className="section-container">
                <div className="toolkit-header">
                  <span className="section-kicker">ENGINEERING TOOLKIT</span>
                  <h2>Tools I build with</h2>
                </div>
                <div className="toolkit-grid">
                  {TOOLKIT.map((group) => (
                    <div key={group.title} className="toolkit-card">
                      <h3>{group.title}</h3>
                      <div className="toolkit-tags">
                        {group.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* BOTTOM CTA / CONTACT SECTION */}
            <section id="contact" className="contact-cta-section">
              <div className="section-container contact-cta-inner">
                <div className="hero-eyebrow">
                  <span className="status-dot" />
                  <span>AVAILABLE FOR NEW WORK</span>
                </div>

                <h2 className="cta-big-heading">
                  Got a project?
                  <br />
                  Let&apos;s build it together.
                </h2>

                <p className="cta-subtext">
                  I&apos;m taking on freelance AI systems, full-stack web apps, and
                  intelligent automation. Tell me what you&apos;re building and I&apos;ll
                  get back to you within a day.
                </p>

                <div className="cta-actions">
                  <button
                    type="button"
                    className="pill-cta"
                    onClick={() => navigatePage('contact')}
                  >
                    Start a project <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="pill-secondary"
                    onClick={copyEmail}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied email!' : PROFILE.email}
                  </button>
                  <a className="pill-secondary" href={PROFILE.cvUrl} download>
                    <Download size={15} /> Download CV
                  </a>
                </div>

                <div className="contact-links-row">
                  <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer">
                    <Phone size={15} /> {PROFILE.phone} (WhatsApp) <ArrowUpRight size={13} />
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    <Code2 size={15} /> GitHub <ArrowUpRight size={13} />
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    <Globe2 size={15} /> LinkedIn <ArrowUpRight size={13} />
                  </a>
                  <a href={PROFILE.gmailUrl} target="_blank" rel="noreferrer">
                    <Mail size={15} /> Gmail <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </section>
          </motion.main>
        )}
      </AnimatePresence>

      <footer className="site-footer">
        <div className="section-container footer-inner">
          <span>© 2026 {PROFILE.fullName.toUpperCase()} · ALL RIGHTS RESERVED</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            BACK TO TOP ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
