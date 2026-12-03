import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import Navigation from '../components/Navigation';
import { WEDDING } from '../config/wedding';
import '../styles/WeddingAnnouncement.css';
import couplePhoto from '../assets/aarti_prakash_jharokha.png';
/* ── Petal colours ── */
const PETAL_COLORS = [
  '#F5C0C8', '#FFCBA4', '#E8D5A3', '#FDDDE6',
  '#FFE0D0', '#F9C6CF', '#FFD6A5', '#D4E8C2',
];

interface Petal {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  shape: 'round' | 'marigold';
}

/* ── Floating petals component ── */
const FloatingPetals: React.FC = () => {
  const [petals] = useState<Petal[]>(() =>
    Array.from({ length: 26 }, (_, i) => ({
      id: i,
      x: (i * 3.9) % 100,
      delay: (i * 0.42) % 11,
      duration: 8 + (i % 8),
      size: 9 + (i % 13),
      color: PETAL_COLORS[i % PETAL_COLORS.length],
      shape: i % 4 === 0 ? 'marigold' : 'round',
    }))
  );

  return (
    <div className="ann-petals" aria-hidden="true">
      {petals.map(p => (
        <div
          key={p.id}
          className={`ann-petal ${p.shape === 'marigold' ? 'ann-petal--marigold' : ''}`}
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
        />
      ))}
    </div>
  );
};

/* ── Floral arch SVG at top ── */
const FloralArch: React.FC = () => (
  <svg
    viewBox="0 0 500 130"
    fill="none"
    className="ann-mandap-svg"
    aria-hidden="true"
  >
    {/* Main arch curves */}
    <path d="M20,130 Q110,10 250,0 Q390,10 480,130" stroke="#C9A84C" strokeWidth="2.5" fill="none" opacity="0.7" />
    <path d="M55,130 Q135,35 250,25 Q365,35 445,130" stroke="#C9A84C" strokeWidth="1.2" fill="none" opacity="0.4" />
    <path d="M85,130 Q155,55 250,46 Q345,55 415,130" stroke="rgba(201,168,76,0.25)" strokeWidth="1" fill="none" />

    {/* Lotus at crown */}
    <g transform="translate(235,-2)">
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a, i) => (
        <ellipse key={i} cx={15} cy={5} rx="8" ry="4.5"
          fill={i % 2 === 0 ? '#FFB7C5' : '#C9A84C'} opacity="0.9"
          transform={`rotate(${a} 15 15)`} />
      ))}
      <circle cx="15" cy="15" r="7" fill="#FFF3E8" stroke="#C9A84C" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="3" fill="#C9A84C" opacity="0.9" />
    </g>

    {/* Marigold garland along arch */}
    {[85, 128, 170, 210, 250, 290, 330, 372, 415].map((x, i) => {
      const archY = 130 - 115 * Math.sin(Math.PI * (x - 20) / 460);
      return (
        <g key={i} transform={`translate(${x - 10},${archY - 13})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, j) => (
            <ellipse key={j} cx={10} cy={3.5} rx="5.5" ry="3"
              fill={j % 2 === 0 ? '#F5A623' : '#FF8C35'} opacity="0.9"
              transform={`rotate(${a} 10 10)`} />
          ))}
          <circle cx="10" cy="10" r="4" fill="#FFD700" opacity="0.95" />
        </g>
      );
    })}

    {/* Rose clusters at arch feet */}
    {([[20, 128], [480, 128]] as [number, number][]).map(([x, y], gi) => (
      <g key={gi} transform={`translate(${x - 16},${y - 22})`}>
        {[0, 60, 120, 180, 240, 300].map((a, j) => (
          <ellipse key={j} cx={16} cy={6} rx="7" ry="4.5"
            fill={j % 2 === 0 ? '#E8A598' : '#C88B91'} opacity="0.9"
            transform={`rotate(${a} 16 16)`} />
        ))}
        <circle cx="16" cy="16" r="5.5" fill="#C9A84C" />
      </g>
    ))}

    {/* Hanging strings with flower drops */}
    {[110, 180, 250, 320, 390].map((x, i) => {
      const topY = 130 - 110 * Math.sin(Math.PI * (x - 20) / 460);
      return (
        <g key={i}>
          <line x1={x} y1={topY} x2={x} y2={topY + 24}
            stroke="rgba(201,168,76,0.4)" strokeWidth="1" strokeDasharray="2,3" />
          <circle cx={x} cy={topY + 27} r="5"
            fill={['#E8A598', '#F5A623', '#FFB7C5', '#C9A84C', '#FF8FA3'][i % 5]}
            opacity="0.85" />
        </g>
      );
    })}
  </svg>
);



/* ── Main component ── */
const WeddingAnnouncement: React.FC = () => {
  const navigate = useNavigate();
  const [showContent, setShowContent] = useState(false);
  const mountRef = useRef<boolean | null>(null);

  useEffect(() => {
    mountRef.current = true;
    const t = setTimeout(() => {
      if (mountRef.current) setShowContent(true);
    }, 300);
    return () => {
      mountRef.current = false;
      clearTimeout(t);
    };
  }, []);

  /* Framer Motion variants */
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.22, delayChildren: 0.4 },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] } },
  };
  const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <div className="announcement-wrapper page-wrapper">
      <Navigation />
      <FloatingPetals />

      {/* Fixed background */}
      <div className="ann-bg" />

      {/* Corner decorations */}
      <div className="ann-corner ann-corner-tl" aria-hidden="true" />
      <div className="ann-corner ann-corner-tr" aria-hidden="true" />
      <div className="ann-corner ann-corner-bl" aria-hidden="true" />
      <div className="ann-corner ann-corner-br" aria-hidden="true" />

      <div className="ann-content">
        <AnimatePresence>
          {showContent && (
            <motion.div
              className="ann-card"
              variants={container}
              initial="hidden"
              animate="visible"
            >
              {/* ── Floral arch at top ── */}
              <motion.div variants={item} className="ann-mandap-deco">
                <FloralArch />
              </motion.div>

              {/* ── Om symbol ── */}
              <motion.div variants={item} className="ann-om">
                <svg viewBox="0 0 60 60" width="44" height="44" aria-hidden="true">
                  <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle"
                    fontFamily="serif" fontSize="38" fill="#C9A84C">ॐ</text>
                </svg>
              </motion.div>

              {/* ── Blessing ── */}
              <motion.p variants={item} className="ann-blessing">
                With the blessings of our families
              </motion.p>
              <motion.p variants={item} className="ann-blessing-hi" lang="hi">
                परिवार के आशीर्वाद के साथ
              </motion.p>

              {/* ── We are getting married ── */}
              <motion.h2 variants={item} className="ann-heading">
                We are getting married!
              </motion.h2>

              {/* ── Couple names above image ── */}
              <motion.div variants={scaleIn} className="ann-names-block">
                <h1 className="ann-names ann-names-above-image">
                  <span className="ann-bride-name">{WEDDING.bride}</span>
                  <span className="ann-amp">&amp;</span>
                  <span className="ann-groom-name">{WEDDING.groom}</span>
                </h1>
              </motion.div>

<motion.div variants={scaleIn} className="ann-couple-frame">
  <img
    className="ann-couple-photo-image"
    src={couplePhoto}
    alt="Aarti and Prakash wedding illustration"
    loading="lazy"
  />
</motion.div>

              {/* ── Complete couple artwork ── */}


              {/* ── Floral separator ── */}
              <motion.div variants={item} className="ann-floral-sep" aria-hidden="true">
                <div className="ann-sep-line" />
                <svg viewBox="0 0 70 36" fill="none" width="70" height="36">
                  {[0, 60, 120, 180, 240, 300].map((a, i) => (
                    <ellipse key={i} cx={35} cy={12} rx={9} ry={5}
                      fill={i % 2 === 0 ? '#E8A598' : '#FFCBA4'} opacity="0.85"
                      transform={`rotate(${a} 35 18)`} />
                  ))}
                  <circle cx="35" cy="18" r="6" fill="#E8D5A3" />
                  <circle cx="35" cy="18" r="3" fill="#C9A84C" opacity="0.8" />
                </svg>
                <div className="ann-sep-line" />
              </motion.div>

              {/* ── Hindi names below image ── */}
              <motion.div variants={item} className="ann-names-block">
                <p className="ann-names-hindi" lang="hi">
                  मनीषा एवं श्रवण
                </p>
              </motion.div>
              {/* ── Tagline ── */}
              <motion.p variants={item} className="ann-tagline">
                "Two hearts, one beautiful journey."
              </motion.p>

              {/* ── Bottom ornament ── */}
              <motion.div variants={item} className="ann-bottom-ornament" aria-hidden="true">
                <svg viewBox="0 0 360 50" fill="none" className="ann-orn-svg">
                  <path d="M0,0 Q90,50 180,50 Q270,50 360,0" stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.6" />
                  {[60, 100, 140, 180, 220, 260, 300].map((x, i) => (
                    <circle key={i} cx={x} cy={22 + Math.abs(x - 180) * 0.15} r="2.5" fill="#C9A84C" opacity="0.4" />
                  ))}
                </svg>
              </motion.div>

              {/* ── CTA — no date shown ── */}
              <motion.div variants={item} className="ann-cta">
                <button
                  id="discover-date-btn"
                  className="btn-royal ann-cta-btn"
                  onClick={() => navigate('/date-reveal')}
                  aria-label="Discover our special wedding date"
                >
                  Discover Our Special Date ✦
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WeddingAnnouncement;
