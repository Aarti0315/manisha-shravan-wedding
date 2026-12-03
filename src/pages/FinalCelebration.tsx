import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import Navigation from '../components/Navigation';
import { useAppContext } from '../context/AppContext';
import { WEDDING } from '../config/wedding';
import '../styles/FinalCelebration.css';

interface TimeLeft {
  days: number; hours: number; minutes: number; seconds: number;
}

interface FireworkParticle {
  id: number; x: number; y: number; color: string;
}

const WEDDING_DATE = new Date('2027-02-15T10:00:00+05:30');

function getTimeLeft(): TimeLeft | null {
  const now = new Date();
  const diff = WEDDING_DATE.getTime() - now.getTime();
  if (diff <= 0) return null;
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const FinalCelebration: React.FC = () => {
  const navigate = useNavigate();
  const { guestName } = useAppContext();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(getTimeLeft());
  const [fireworks, setFireworks] = useState<FireworkParticle[]>([]);
  const fwId = useRef(0);
  const fwTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Live countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Periodic fireworks
  useEffect(() => {
    const launchBurst = () => {
      const colors = ['#C59A52', '#E8C17A', '#FF6B6B', '#4ECDC4', '#fff', '#FF8C94', '#C88B91'];
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          setFireworks(prev => [...prev, {
            id: fwId.current++,
            x: 10 + Math.random() * 80,
            y: 5 + Math.random() * 60,
            color: colors[Math.floor(Math.random() * colors.length)],
          }]);
        }, i * 150);
      }
      fwTimerRef.current = setTimeout(launchBurst, 2500 + Math.random() * 2000);
    };
    launchBurst();
    return () => { if (fwTimerRef.current) clearTimeout(fwTimerRef.current); };
  }, []);

  const removeFirework = (id: number) => {
    setFireworks(prev => prev.filter(f => f.id !== id));
  };

  const isOver = timeLeft === null;

  const pad = (n: number) => String(n).padStart(2, '0');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="celebration-wrapper page-wrapper">
      <Navigation />
      <div className="cel-bg" />

      {/* Floating petals */}
      <div className="cel-petals" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <div
            key={i}
            className="cel-petal"
            style={{
              left: `${(i * 4.7) % 100}%`,
              animationDelay: `${(i * 0.47) % 10}s`,
              animationDuration: `${7 + (i % 7)}s`,
              width: `${8 + (i % 10)}px`,
              height: `${8 + (i % 10)}px`,
              background: ['#C88B91','#E8B4B8','#C59A52','#E8D5A3','#FF8FA3','#F9C6CF','#FFD6A5'][i % 7],
            }}
          />
        ))}
      </div>

      {/* Fairy lights string */}
      <div className="cel-fairy-lights" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <div key={i} className="cel-light-bulb" style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>

      {/* Fireworks */}
      {fireworks.map(fw => (
        <div
          key={fw.id}
          className="cel-firework"
          style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
          onAnimationEnd={() => removeFirework(fw.id)}
          aria-hidden="true"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="cel-fw-particle"
              style={{
                background: fw.color,
                boxShadow: `0 0 6px ${fw.color}`,
                transform: `rotate(${i * 30}deg)`,
              }}
            />
          ))}
        </div>
      ))}

      {/* Main content */}
      <motion.div
        className="cel-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Mandap / floral arch decoration */}
        <motion.div variants={itemVariants} className="cel-mandap-deco" aria-hidden="true">
          <svg viewBox="0 0 500 120" fill="none" className="cel-mandap-svg">
            {/* Main arch */}
            <path d="M20,120 Q100,10 250,0 Q400,10 480,120" stroke="#C9A84C" strokeWidth="2" fill="none" opacity="0.7"/>
            <path d="M50,120 Q120,30 250,22 Q380,30 450,120" stroke="#C9A84C" strokeWidth="1" fill="none" opacity="0.4"/>

            {/* Hanging marigold garland */}
            {[80, 120, 160, 200, 240, 260, 280, 320, 360, 400].map((x, i) => {
              const archY = 120 - 100 * Math.sin(Math.PI * (x - 20) / 460);
              return (
                <g key={i} transform={`translate(${x - 10}, ${archY - 12})`}>
                  {/* Marigold petals */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a, j) => (
                    <ellipse key={j} cx={10} cy={4} rx="5" ry="3"
                      fill={j % 2 === 0 ? '#F5A623' : '#FF6B35'} opacity="0.85"
                      transform={`rotate(${a} 10 10)`}/>
                  ))}
                  <circle cx="10" cy="10" r="4" fill="#FFD700" opacity="0.9"/>
                </g>
              );
            })}

            {/* Rose clusters at arch ends */}
            {[[20, 118], [480, 118]].map(([x, y], gi) => (
              <g key={gi} transform={`translate(${x - 15},${y - 20})`}>
                {[0, 60, 120, 180, 240, 300].map((a, j) => (
                  <ellipse key={j} cx={15} cy={6} rx="6" ry="4"
                    fill={j % 2 === 0 ? '#E8A598' : '#C88B91'} opacity="0.9"
                    transform={`rotate(${a} 15 15)`}/>
                ))}
                <circle cx="15" cy="15" r="5" fill="#C9A84C"/>
              </g>
            ))}

            {/* Centre lotus */}
            <g transform="translate(235,-2)">
              {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a, i) => (
                <ellipse key={i} cx={15} cy={5} rx="7" ry="4"
                  fill={i % 2 === 0 ? '#FFB7C5' : '#C9A84C'} opacity="0.85"
                  transform={`rotate(${a} 15 15)`}/>
              ))}
              <circle cx="15" cy="15" r="6" fill="#FFF3E8" stroke="#C9A84C" strokeWidth="1.5"/>
            </g>

            {/* Hanging strings with flowers */}
            {[100, 170, 250, 330, 400].map((x, i) => {
              const topY = 120 - 95 * Math.sin(Math.PI * (x - 20) / 460);
              return (
                <g key={i}>
                  <line x1={x} y1={topY} x2={x} y2={topY + 22}
                    stroke="rgba(201,168,76,0.4)" strokeWidth="1" strokeDasharray="2,3"/>
                  <circle cx={x} cy={topY + 25} r="4"
                    fill={['#E8A598','#F5A623','#FFB7C5','#C9A84C','#FF8FA3'][i % 5]}
                    opacity="0.8"/>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Blessing */}
        <motion.div variants={itemVariants} className="cel-blessing">
          <p className="cel-blessing-en">Your blessings are our greatest gift.</p>
          <p className="cel-blessing-hi" lang="hi">आपका आशीर्वाद ही हमारे लिए सबसे बड़ा उपहार है।</p>
        </motion.div>

        {/* Names */}
        <motion.div variants={itemVariants} className="cel-names-block">
          <p className="cel-names-label">Together Forever</p>
          <h1 className="cel-names">
            {WEDDING.bride} <span className="cel-amp">&amp;</span> {WEDDING.groom}
          </h1>
          <p className="cel-names-hindi" lang="hi">मनीषा एवं श्रवण</p>
        </motion.div>

        {/* Countdown / Post-wedding */}
        <motion.div variants={itemVariants} className="cel-countdown-block">
          {isOver ? (
            <div className="cel-over-msg">
              <p className="cel-over-title">Today, our forever begins! 🎊</p>
              <p className="cel-over-sub" lang="hi">आज से शुरू होती है हमारी नई ज़िन्दगी</p>
              <p className="cel-over-date">{WEDDING.date} · {WEDDING.venue}</p>
            </div>
          ) : (
            <>
              <p className="cel-countdown-label">Wedding Begins In</p>
              <div className="cel-countdown" role="timer" aria-live="polite" aria-label="Wedding countdown">
                {[
                  { value: timeLeft.days, label: 'Days' },
                  { value: timeLeft.hours, label: 'Hours' },
                  { value: timeLeft.minutes, label: 'Minutes' },
                  { value: timeLeft.seconds, label: 'Seconds' },
                ].map((unit, i) => (
                  <React.Fragment key={unit.label}>
                    <div className="cel-unit">
                      <div className="cel-unit-value">{pad(unit.value)}</div>
                      <div className="cel-unit-label">{unit.label}</div>
                    </div>
                    {i < 3 && <div className="cel-colon" aria-hidden="true">:</div>}
                  </React.Fragment>
                ))}
              </div>
              <p className="cel-countdown-date">
                {WEDDING.date} · {WEDDING.time} IST
              </p>
            </>
          )}
        </motion.div>

        {/* Guest message if present */}
        {guestName && (
          <motion.div variants={itemVariants} className="cel-guest-note">
            <p className="cgn-text">
              We are looking forward to celebrating with you, <strong>{guestName}</strong>! 💛
            </p>
          </motion.div>
        )}

        {/* Info row */}
        <motion.div variants={itemVariants} className="cel-info-row">
          <div className="cel-info-card">
            <span className="cic-icon" aria-hidden="true">📍</span>
            <p className="cic-label">Venue</p>
            <p className="cic-value">{WEDDING.venue}</p>
            <p className="cic-sub">{WEDDING.village}, {WEDDING.state}</p>
          </div>
          <div className="cel-info-card">
            <span className="cic-icon" aria-hidden="true">📅</span>
            <p className="cic-label">Date</p>
            <p className="cic-value">{WEDDING.date}</p>
            <p className="cic-sub">{WEDDING.day}</p>
          </div>
          <div className="cel-info-card">
            <span className="cic-icon" aria-hidden="true">🕙</span>
            <p className="cic-label">Time</p>
            <p className="cic-value">{WEDDING.time}</p>
            <p className="cic-sub">Indian Standard Time</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants} className="cel-cta">
          <button
            id="experience-again-btn"
            className="btn-royal"
            onClick={() => navigate('/')}
            aria-label="Experience the invitation again from the beginning"
          >
            <span>Experience the Invitation Again</span>
          </button>
          <a
            href={WEDDING.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            aria-label="Get venue directions on Google Maps"
          >
            <span>Get Directions</span>
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="cel-footer">
          <p className="cel-footer-text">
            Made with ❤️ for Aarti &amp; Prakash · {WEDDING.date}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FinalCelebration;
