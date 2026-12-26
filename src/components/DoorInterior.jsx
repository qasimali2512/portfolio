import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Code2, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { DOORS } from '../data/portfolioData';

export default function DoorInterior({ doorId, onBack, onSelectDoor, onStartProject }) {
  const door = DOORS.find((d) => d.id === doorId) || DOORS[0];

  return (
    <motion.section
      className="door-interior"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="interior-ambient" style={{ background: door.accent }} />

      <div className="section-container">
        <div className="interior-topbar">
          <button type="button" className="back-doors-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to the doors
          </button>

          <div className="interior-door-tabs">
            {DOORS.map((d) => (
              <button
                key={d.id}
                type="button"
                className={`interior-tab ${d.id === door.id ? 'is-active' : ''}`}
                onClick={() => onSelectDoor(d.id)}
              >
                <span className="tab-swatch" style={{ background: d.accent }} />
                {d.navLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="interior-hero">
          <span className="interior-kicker" style={{ color: door.accent }}>
            {door.subtitle}
          </span>
          <h1>{door.title}</h1>
          <p>{door.description}</p>
        </div>

        <motion.div
          className="interior-overview-card"
          style={{ '--door-accent': door.accent }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <div className="overview-head">
            <span className="overview-badge">
              <Sparkles size={13} style={{ color: door.accent }} /> CORE CAPABILITIES &amp; ARCHITECTURE
            </span>
            <span className="overview-count">
              {door.projects.length} {door.projects.length === 1 ? 'Project' : 'Projects'} Inside
            </span>
          </div>
          <div className="overview-bullets">
            {door.bullets.map((bullet) => (
              <div key={bullet} className="overview-bullet-item">
                <span className="overview-check" style={{ borderColor: door.accent, color: door.accent }}>
                  <Check size={12} />
                </span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="interior-projects">
          {door.projects.map((project, index) => (
            <motion.article
              key={project.name}
              className={`showcase-row ${index % 2 === 1 ? 'is-reversed' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="showcase-copy">
                <span className="showcase-tag">{project.tag}</span>
                <h2>{project.name}</h2>
                <p className="showcase-sub">{project.subtitle}</p>
                <p className="showcase-desc">{project.description}</p>

                <ul className="showcase-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={15} style={{ color: door.accent }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="showcase-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="showcase-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-cta"
                    >
                      <ExternalLink size={14} /> Live Demo <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-secondary"
                    >
                      <Code2 size={14} /> GitHub <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="pill-secondary"
                    onClick={onStartProject}
                  >
                    Build something similar <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>

              <div className="showcase-monitor-wrap">
                <div className={`imac-monitor theme-${project.screenTheme}`}>
                  <div className="imac-bezel">
                    <div className="imac-screen">
                      <div className="screen-chrome">
                        <span className="dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="screen-url">
                          qasimali.dev / {project.name.toLowerCase().replace(/\s+/g, '-')}
                        </span>
                      </div>
                      <div className="screen-body">
                        <span className="screen-eyebrow">{project.screenEyebrow}</span>
                        <h3>{project.screenHeadline}</h3>
                        <p>{project.screenSub}</p>
                        <div className="screen-metric">
                          <Layers size={13} />
                          <span>{project.screenMetric}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="imac-chin" />
                  <div className="imac-stand" />
                  <div className="imac-base" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="interior-footer-bar">
          <button type="button" className="back-doors-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to the doors
          </button>
        </div>
      </div>
    </motion.section>
  );
}
