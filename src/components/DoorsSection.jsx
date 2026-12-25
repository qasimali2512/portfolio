import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { DOORS } from '../data/portfolioData';

export default function DoorsSection({ onOpenDoor }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [portalDoor, setPortalDoor] = useState(null);

  const activeDoor = DOORS[activeIndex];

  const handleOpen = (door) => {
    if (portalDoor) return;
    setPortalDoor(door);
    setTimeout(() => {
      onOpenDoor(door.id);
      setPortalDoor(null);
    }, 950);
  };

  return (
    <section id="doors" className="doors-section">
      <div className="section-container">
        <motion.div
          className="doors-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">
            <Sparkles size={13} /> CHOOSE A DISCIPLINE
          </span>
          <h2 className="doors-heading">Magic happens behind the doors</h2>
        </motion.div>

        <div className="doors-stage">
          <div className="doors-corridor">
            {DOORS.map((door, idx) => {
              const isActive = idx === activeIndex;
              const isOpening = portalDoor?.id === door.id;
              return (
                <div
                  key={door.id}
                  className={`door-slot ${isActive ? 'is-active' : ''} ${
                    isOpening ? 'is-opening' : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    setActiveIndex(idx);
                    handleOpen(door);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpen(door);
                    }
                  }}
                  aria-label={`Open ${door.title} door`}
                >
                  <div className="door-frame">
                    <div className="door-void" />
                    <div
                      className="door-leaf"
                      style={{
                        '--door-base': door.color,
                        '--door-light': door.colorLight,
                        '--door-dark': door.colorDark,
                        '--door-accent': door.accent,
                      }}
                    >
                      <div className="door-plate">
                        <span>{door.plateTitle}</span>
                      </div>

                      <div className="door-panels-top">
                        <div className="door-panel" />
                        <div className="door-panel" />
                      </div>

                      <div className="door-hardware">
                        <div className="door-handle" />
                        <div className="door-keyhole" />
                      </div>

                      <div className="door-panels-bottom">
                        <div className="door-panel" />
                        <div className="door-panel" />
                      </div>
                    </div>
                  </div>
                  <span className="door-floor-glow" style={{ background: door.accent }} />
                </div>
              );
            })}
          </div>

          <motion.div
            key={activeDoor.id}
            className="door-spotlight"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="spotlight-eyebrow" style={{ color: activeDoor.accent }}>
              {activeDoor.subtitle}
            </div>
            <h3>{activeDoor.title}</h3>
            <p className="spotlight-desc">{activeDoor.description}</p>

            <ul className="spotlight-list">
              {activeDoor.bullets.map((item) => (
                <li key={item}>
                  <span className="spotlight-check" style={{ borderColor: activeDoor.accent }}>
                    <Check size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="spotlight-actions">
              <button
                type="button"
                className="open-door-btn"
                onClick={() => handleOpen(activeDoor)}
              >
                Click to open <ArrowRight size={15} />
              </button>
              <span className="spotlight-count">
                {activeDoor.projects.length} featured{' '}
                {activeDoor.projects.length === 1 ? 'project' : 'projects'} inside
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-screen 3D Door Walk-Through Portal */}
      <AnimatePresence>
        {portalDoor && (
          <motion.div
            className="door-portal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="portal-camera"
              style={{ transformOrigin: '60% 48%' }}
              initial={{ scale: 0.92, opacity: 1 }}
              animate={{ scale: [0.92, 1.04, 2.35], opacity: [1, 1, 0] }}
              transition={{
                duration: 0.95,
                times: [0, 0.38, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="portal-frame">
                <div
                  className="portal-room-glow"
                  style={{
                    background: `radial-gradient(circle at 55% 48%, ${portalDoor.accent}28, #07080a 72%)`,
                  }}
                />
                <motion.div
                  className="portal-leaf"
                  style={{
                    '--door-base': portalDoor.color,
                    '--door-light': portalDoor.colorLight,
                    '--door-dark': portalDoor.colorDark,
                  }}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -108 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="door-plate">
                    <span>{portalDoor.plateTitle}</span>
                  </div>
                  <div className="door-panels-top">
                    <div className="door-panel" />
                    <div className="door-panel" />
                  </div>
                  <div className="door-hardware">
                    <div className="door-handle" />
                    <div className="door-keyhole" />
                  </div>
                  <div className="door-panels-bottom">
                    <div className="door-panel" />
                    <div className="door-panel" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
