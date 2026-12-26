import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const QUICK_TOPICS = [
  'Agentic AI / Multi-Agent System',
  'LLM Evaluation & RAG',
  'AI Automation (n8n / Voice)',
  'Full-Stack Web / Mobile App',
];

export default function ContactPage({ onBack, initialTopic = '' }) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(initialTopic || QUICK_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const topicsList =
    initialTopic && !QUICK_TOPICS.includes(initialTopic)
      ? [initialTopic, ...QUICK_TOPICS]
      : QUICK_TOPICS;

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendViaGmail = (e) => {
    e.preventDefault();
    const subject = `Project Inquiry: ${topic}${name ? ` — from ${name}` : ''}`;
    const body = [
      name ? `Hi Qasim, I'm ${name}.` : 'Hi Qasim,',
      '',
      `Topic: ${topic}`,
      '',
      message || 'I would like to discuss a project with you.',
    ].join('\n');
    const url = `${PROFILE.gmailUrl}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank', 'noreferrer');
  };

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
          <span className="contact-live-pill">
            <span className="status-dot" /> Available for work · Replies within 24h
          </span>
        </div>

        <motion.div
          className="subpage-hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <span className="section-kicker">
            <Sparkles size={13} /> LET&apos;S CONNECT
          </span>
          <h1>Let&apos;s build something extraordinary.</h1>
          <p>
            Have an AI product, multi-agent system, or full-stack web app in mind?
            Send a quick brief directly via Gmail or reach out on WhatsApp.
          </p>
        </motion.div>

        <div className="contact-page-grid">
          <motion.form
            className="contact-brief-card"
            onSubmit={handleSendViaGmail}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="brief-header">
              <h2>Send a quick project brief</h2>
              <p>Opens pre-filled in Gmail so you can send in one click.</p>
            </div>

            <div className="brief-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="e.g. Alex Carter"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="brief-field">
              <label>What are we building?</label>
              <div className="topic-chips">
                {topicsList.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`topic-chip ${topic === t ? 'is-active' : ''}`}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="brief-field">
              <label htmlFor="contact-msg">Project Details</label>
              <textarea
                id="contact-msg"
                rows={4}
                placeholder="Tell me a little about your timeline, goals, or stack..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="brief-actions">
              <button type="submit" className="pill-cta">
                <Send size={14} /> Open in Gmail <ArrowUpRight size={15} />
              </button>
              <a
                className="pill-secondary"
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Phone size={14} /> Chat on WhatsApp <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.form>

          <motion.div
            className="contact-info-stack"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <div className="contact-glass-card">
              <span className="section-kicker">DIRECT CHANNELS</span>
              <a
                className="contact-channel-row"
                href={PROFILE.gmailUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="channel-icon">
                  <Mail size={17} />
                </span>
                <span className="channel-text">
                  <small>GMAIL</small>
                  <b>{PROFILE.email}</b>
                </span>
                <ArrowUpRight size={15} />
              </a>

              <a
                className="contact-channel-row"
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="channel-icon">
                  <Phone size={17} />
                </span>
                <span className="channel-text">
                  <small>WHATSAPP</small>
                  <b>{PROFILE.phone}</b>
                </span>
                <ArrowUpRight size={15} />
              </a>

              <div className="contact-channel-row is-static">
                <span className="channel-icon">
                  <MapPin size={17} />
                </span>
                <span className="channel-text">
                  <small>LOCATION</small>
                  <b>{PROFILE.location}</b>
                </span>
              </div>

              <div className="contact-quick-btns">
                <button type="button" className="pill-secondary" onClick={copyEmail}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Email Copied!' : 'Copy Email'}
                </button>
                <a className="pill-secondary" href={PROFILE.cvUrl} download>
                  <Download size={14} /> Download CV
                </a>
              </div>
            </div>

            <div className="contact-glass-card">
              <span className="section-kicker">SOCIAL PROFILES</span>
              <div className="social-card-links">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Code2 size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Globe2 size={16} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
