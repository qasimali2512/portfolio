import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Layers } from 'lucide-react';
import { ALL_PROJECTS, PROFILE } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'agentic', label: 'Agentic AI' },
  { id: 'automation', label: 'Automation & Voice' },
  { id: 'fullstack', label: 'Full-Stack & Apps' },
];

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  const text = `${project.type} ${project.name} ${project.stack.join(' ')}`.toLowerCase();
  if (filter === 'agentic') {
    return text.includes('agent') || text.includes('llm') || text.includes('jarvis') || text.includes('lead');
  }
  if (filter === 'automation') {
    return text.includes('automation') || text.includes('voice') || text.includes('social') || text.includes('n8n');
  }
  if (filter === 'fullstack') {
    return text.includes('react') || text.includes('fastapi') || text.includes('flutter') || text.includes('meeting');
  }
  return true;
}

export default function ProjectsPage({ onBack, onGoServices }) {
  const [filter, setFilter] = useState('all');
  const filtered = ALL_PROJECTS.filter((p) => matchesFilter(p, filter));

  return (
    <motion.section
      className="subpage-wrap"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="subpage-ambient" />

      <div className="section-container">
        <div className="subpage-topbar">
          <button type="button" className="back-doors-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to Home
          </button>
          <button type="button" className="back-doors-btn" onClick={onGoServices}>
            View Services <ArrowRight size={15} />
          </button>
        </div>

        <motion.div
          className="subpage-hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
        >
          <span className="section-kicker">
            <Layers size={13} /> ALL PROJECTS
          </span>
          <h1>Selected engineering work</h1>
          <p>
            Production-minded AI agents, voice &amp; lead generation platforms, hybrid
            AST code reviewers, and real-time collaborative apps.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-pill ${active ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="filter-pill-label">{f.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj, idx) => (
              <motion.article
                layout
                key={proj.name}
                className="project-card"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <div className="diff-top">
                  <span className="diff-num">{proj.num}</span>
                  <span className="diff-tag">{proj.type}</span>
                </div>
                <h3>{proj.name}</h3>
                <p>{proj.desc}</p>
                <div className="diff-tools">
                  {proj.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-repo-link"
                >
                  <Code2 size={14} /> View on GitHub <ArrowUpRight size={13} />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="subpage-cta-banner"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div>
            <span className="section-kicker">MORE ON GITHUB</span>
            <h2>Want to see full repositories or collaborate?</h2>
          </div>
          <div className="subpage-cta-actions">
            <a
              className="pill-cta"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub <ArrowUpRight size={15} />
            </a>
            <a
              className="pill-secondary"
              href={PROFILE.gmailUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
