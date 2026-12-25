import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone, Sparkles } from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolioData';

export default function ServicesPage({ onBack, onGoProjects }) {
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
          <button type="button" className="back-doors-btn" onClick={onGoProjects}>
            Explore Projects <ArrowRight size={15} />
          </button>
        </div>

        <motion.div
          className="subpage-hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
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

        <div className="services-grid">
          {SERVICES.map((srv, idx) => (
            <motion.article
              key={srv.num}
              className="service-item-card"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.08 + idx * 0.06 }}
            >
              <div className="diff-top">
                <span className="diff-num">{srv.num}</span>
                <a
                  href={PROFILE.gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="service-inquire"
                  aria-label={`Inquire about ${srv.title}`}
                >
                  <ArrowUpRight size={15} />
                </a>
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
              <div className="diff-tools">
                {srv.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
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
