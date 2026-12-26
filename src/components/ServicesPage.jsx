import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Architecture & Scope',
    desc: 'We align on your product goal, AI/agent workflow, data sources, and measurable success criteria.',
    accent: '#68a4ff',
  },
  {
    step: '02',
    title: 'Build, Eval & Guardrails',
    desc: 'Iterative engineering with LangGraph/FastAPI/React plus DeepEval, RAGAS & LangSmith quality checks.',
    accent: '#7ee0a3',
  },
  {
    step: '03',
    title: 'Deploy & Handover',
    desc: 'Containerized deployment on Docker, Vercel, Render, AWS, or Azure with clean documentation.',
    accent: '#dfb86c',
  },
];

export default function ServicesPage({ onBack, onGoProjects, onGoContact }) {
  return (
    <motion.section
      className="subpage-wrap"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="subpage-ambient" />

      <div className="section-container">
        <div className="subpage-topbar">
          <button type="button" className="back-doors-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to Home
          </button>
          <div className="subpage-topbar-right">
            <button type="button" className="back-doors-btn" onClick={onGoProjects}>
              Explore Projects <ArrowRight size={15} />
            </button>
            <button type="button" className="pill-cta" onClick={onGoContact}>
              Contact Me <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <motion.div
          className="subpage-hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <span className="section-kicker">
            <Sparkles size={13} /> SERVICES I OFFER
          </span>
          <h1>What I can build for you</h1>
          <p>
            End-to-end AI engineering, evaluated LLM &amp; RAG systems, automation
            workflows, and full-stack product development — built for production.
          </p>
        </motion.div>

        {/* How We Work - One-time Water Drop Process Strip */}
        <div className="process-strip">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              className="process-card"
              style={{ '--proc-accent': item.accent }}
              initial={{ opacity: 0, y: -44, rotateX: 20, scaleY: 1.06 }}
              animate={{
                opacity: [0, 1, 1, 1],
                y: [-44, 4, -6, 0],
                rotateX: [20, -4, 2, 0],
                scaleY: [1.06, 0.95, 1.01, 1],
              }}
              transition={{
                duration: 0.7,
                delay: 0.08 + idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
            >
              <motion.span
                className="drop-ripple"
                style={{ borderColor: item.accent }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 0.45, 0], scale: [0.5, 1.12, 1.28] }}
                transition={{ duration: 0.65, delay: 0.34 + idx * 0.14, ease: 'easeOut' }}
              />
              <span className="process-step" style={{ color: item.accent }}>
                STEP {item.step}
              </span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="services-grid">
          {SERVICES.map((srv, idx) => (
            <motion.article
              key={srv.num}
              className="service-item-card fancy-service-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.14 + idx * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <div className="service-card-glow" />
              <div className="diff-top">
                <span className="diff-num">{srv.num}</span>
                <button
                  type="button"
                  onClick={() => onGoContact(srv.title)}
                  className="service-inquire"
                  aria-label={`Inquire about ${srv.title}`}
                >
                  <ArrowUpRight size={15} />
                </button>
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
              <div className="diff-tools">
                {srv.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onGoContact(srv.title)}
                className="service-discuss-link"
              >
                <CheckCircle2 size={14} /> Discuss this service <ArrowUpRight size={13} />
              </button>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="subpage-cta-banner"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <div>
            <span className="section-kicker">HAVE A PROJECT IN MIND?</span>
            <h2>Let&apos;s turn your idea into a working AI product.</h2>
          </div>
          <div className="subpage-cta-actions">
            <a
              className="pill-cta"
              href={PROFILE.gmailUrl}
              target="_blank"
              rel="noreferrer"
            >
              Email via Gmail <ArrowUpRight size={15} />
            </a>
            <a
              className="pill-secondary"
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={15} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
