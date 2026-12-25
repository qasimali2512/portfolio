import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData';

export default function TimelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observers = itemRefs.current.map((el, idx) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIdx(idx);
            }
          });
        },
        { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
      );
      observer.observe(el);
      return observer;
    });

    return () => {
      observers.forEach((obs) => obs && obs.disconnect());
    };
  }, []);

  const current = TIMELINE[activeIdx] || TIMELINE[0];

  const scrollToMilestone = (idx) => {
    setActiveIdx(idx);
    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="story" className="timeline-section">
      <div className="section-container timeline-grid">
        <div className="timeline-left">
          <div className="timeline-sticky">
            <div className="timeline-dial" aria-hidden="true">
              <div className="dial-ring dial-ring-outer" />
              <div className="dial-ring dial-ring-inner" />
            </div>

            <span className="story-eyebrow">
              <i className="gold-dot" /> My story
            </span>
            <h2 className="story-heading">Let&apos;s go back in time.</h2>

            <div className="story-year-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.year}
                  className="story-year"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  {current.year}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="story-range">{current.range}</div>

            <div className="story-counter">
              <span className="counter-dots">
                {TIMELINE.map((item, idx) => (
                  <button
                    key={item.year + idx}
                    type="button"
                    className={`counter-dot ${idx === activeIdx ? 'is-active' : ''}`}
                    onClick={() => scrollToMilestone(idx)}
                    aria-label={`Jump to ${item.year}`}
                  />
                ))}
              </span>
              <span className="counter-text">
                <b>0{activeIdx + 1}</b> / 0{TIMELINE.length}
              </span>
            </div>
          </div>
        </div>

        <div className="timeline-right">
          <div className="timeline-rail" />
          {TIMELINE.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={item.year + item.role}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`milestone-card ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="milestone-node" />
                <div className="milestone-meta">
                  <span>{item.range}</span>
                  <span>·</span>
                  <span>{item.org}</span>
                </div>
                <h3>{item.role}</h3>
                <p className="milestone-summary">{item.summary}</p>
                <ul className="milestone-bullets">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
