import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DOORS } from '../data/portfolioData';

export default function DoorInterior({ doorId, onBack, onSelectDoor, onStartProject }) {
  const door = DOORS.find((d) => d.id === doorId) || DOORS[0];

  return (
    <motion.section
      className="door-interior"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="interior-ambient" style={{ background: door.accent }} />

      <div className="section-container">
        <div className="interior-topbar">
          <button type="button" className="back-doors-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to the doors
          </button>

          <div className="interior-door-tabs" role="tablist" aria-label="Switch discipline">
            {DOORS.map((d) => {
              const isActive = d.id === door.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`interior-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectDoor(d.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDoorTabBg"
                      className="interior-tab-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="interior-tab-content">
                    <span className="tab-swatch" style={{ background: d.accent }} />
                    {d.navLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={door.id}
          className="interior-hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="interior-kicker" style={{ color: door.accent }}>
            <Sparkles size={13} /> {door.subtitle}
          </span>
          <h1>{door.title}</h1>
          <p>{door.description}</p>
        </motion.div>

        <div className="interior-capabilities-grid">
          {door.bullets.map((bullet, idx) => (
            <motion.div
              key={`${door.id}-${bullet}`}
              className="capability-mini-card"
              style={{ '--door-accent': door.accent }}
              initial={{ opacity: 0, y: -56, rotateX: 24, scaleX: 0.92, scaleY: 1.08 }}
              animate={{
                opacity: [0, 1, 1, 1, 1],
                y: [-56, 5, -9, 2, 0],
                rotateX: [24, -6, 3, -1, 0],
                scaleX: [0.92, 1.06, 0.98, 1.01, 1],
                scaleY: [1.08, 0.93, 1.02, 0.99, 1],
              }}
              transition={{
                duration: 0.78,
                delay: 0.08 + idx * 0.14,
                times: [0, 0.45, 0.7, 0.86, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                rotateX: 8,
                rotateY: -5,
                scale: 1.02,
                transition: { type: 'spring', stiffness: 320, damping: 20 },
              }}
            >
              <motion.span
                className="drop-ripple"
                style={{ borderColor: door.accent }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0.55, 0], scale: [0.5, 1.15, 1.35] }}
                transition={{
                  duration: 0.7,
                  delay: 0.38 + idx * 0.14,
                  ease: 'easeOut',
                }}
              />
              <span className="capability-num" style={{ color: door.accent }}>
                0{idx + 1}
              </span>
              <p>{bullet}</p>
            </motion.div>
          ))}
        </div>

        <div className="interior-projects-divider">
          <span className="section-kicker">
            <Layers size={13} /> FEATURED PROJECTS ({door.projects.length})
          </span>
        </div>

        <div className="interior-projects">
          {door.projects.map((project, index) => (
            <motion.article
              key={project.name}
              className={`showcase-row ${index % 2 === 1 ? 'is-reversed' : ''}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: index * 0.08 }}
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
                    onClick={() => onStartProject(`Similar to ${project.name}`)}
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
