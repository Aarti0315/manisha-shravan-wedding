import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import Navigation from '../components/Navigation';
import { WEDDING } from '../config/wedding';
import '../styles/VenueDetails.css';

/* ── Floating Petals ── */
interface Petal {
  id: number; x: number; delay: number; duration: number;
  size: number; color: string; rotation: number; shape: 'circle' | 'oval' | 'heart';
}

const FloatingPetals: React.FC = () => {
  const [petals] = useState<Petal[]>(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 7 + Math.random() * 8,
      size: 6 + Math.random() * 12,
      color: ['#C88B91','#E8B4B8','#FF8FA3','#C59A52','#E8D5A3','#F9C9CE','#FFDDE1'][Math.floor(Math.random() * 7)],
      rotation: Math.random() * 360,
      shape: ['circle','oval','heart'][Math.floor(Math.random() * 3)] as 'circle' | 'oval' | 'heart',
    }))
  );

  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className={`petal petal-${p.shape}`}
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.shape === 'oval' ? p.size * 0.6 : p.size,
            background: p.color,
            '--start-rotation': `${p.rotation}deg`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

/* ── Animated Marigold ── */
const MariGold: React.FC<{ size?: number; x: number; y: number; delay?: number }> = ({
  size = 40, x, y, delay = 0,
}) => (
  <motion.div
    style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, zIndex: 1 }}
    animate={{ rotate: [0, 10, -8, 5, -5, 0], scale: [1, 1.05, 0.98, 1.03, 1] }}
    transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 60 60" width={size} height={size}>
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="30" cy="12" rx="6" ry="10"
          fill={i % 2 === 0 ? '#FF8C00' : '#FFA500'}
          opacity="0.85"
          transform={`rotate(${i * 30} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="10" fill="#FF6B00" />
      <circle cx="30" cy="30" r="6" fill="#FFD700" />
      <circle cx="30" cy="30" r="3" fill="#FF4500" />
    </svg>
  </motion.div>
);

/* ── Rajasthani Haveli / Palace SVG Illustration ── */
const HaveliIllustration: React.FC = () => (
  <svg
    viewBox="0 0 400 200"
    fill="none"
    className="haveli-svg"
    aria-label="Rajasthani haveli illustration"
    role="img"
  >
    {/* Sky gradient */}
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(197,154,82,0.1)" />
        <stop offset="100%" stopColor="rgba(197,154,82,0.02)" />
      </linearGradient>
      <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="rgba(197,154,82,0.35)" />
        <stop offset="100%" stopColor="rgba(197,154,82,0.12)" />
      </linearGradient>
    </defs>

    {/* Ground base */}
    <rect x="0" y="175" width="400" height="25" fill="rgba(197,154,82,0.08)" />

    {/* Main central structure */}
    <rect x="140" y="80" width="120" height="95" fill="url(#wallGrad)" stroke="rgba(197,154,82,0.5)" strokeWidth="1"/>

    {/* Central jharokha arch */}
    <path d="M165,80 Q200,55 235,80" stroke="rgba(197,154,82,0.7)" strokeWidth="1.5" fill="rgba(197,154,82,0.1)"/>
    <rect x="168" y="80" width="64" height="50" fill="rgba(197,154,82,0.08)" stroke="rgba(197,154,82,0.4)" strokeWidth="1"/>
    {/* Jharokha inner arch */}
    <path d="M172,80 Q200,62 228,80" stroke="rgba(197,154,82,0.5)" strokeWidth="1" fill="none"/>
    {/* Jharokha window lattice */}
    <line x1="200" y1="82" x2="200" y2="130" stroke="rgba(197,154,82,0.4)" strokeWidth="0.8"/>
    <line x1="172" y1="106" x2="228" y2="106" stroke="rgba(197,154,82,0.4)" strokeWidth="0.8"/>
    <circle cx="200" cy="93" r="4" fill="rgba(197,154,82,0.4)" />

    {/* Left wing */}
    <rect x="60" y="100" width="80" height="75" fill="url(#wallGrad)" stroke="rgba(197,154,82,0.4)" strokeWidth="1"/>
    <path d="M75,100 Q100,78 125,100" stroke="rgba(197,154,82,0.6)" strokeWidth="1.5" fill="rgba(197,154,82,0.1)"/>
    <rect x="80" y="100" width="40" height="40" fill="rgba(197,154,82,0.07)" stroke="rgba(197,154,82,0.3)" strokeWidth="0.8"/>
    <path d="M82,100 Q100,84 118,100" stroke="rgba(197,154,82,0.4)" strokeWidth="1" fill="none"/>
    <line x1="100" y1="102" x2="100" y2="140" stroke="rgba(197,154,82,0.3)" strokeWidth="0.7"/>
    <line x1="82" y1="121" x2="118" y2="121" stroke="rgba(197,154,82,0.3)" strokeWidth="0.7"/>

    {/* Right wing */}
    <rect x="260" y="100" width="80" height="75" fill="url(#wallGrad)" stroke="rgba(197,154,82,0.4)" strokeWidth="1"/>
    <path d="M275,100 Q300,78 325,100" stroke="rgba(197,154,82,0.6)" strokeWidth="1.5" fill="rgba(197,154,82,0.1)"/>
    <rect x="280" y="100" width="40" height="40" fill="rgba(197,154,82,0.07)" stroke="rgba(197,154,82,0.3)" strokeWidth="0.8"/>
    <path d="M282,100 Q300,84 318,100" stroke="rgba(197,154,82,0.4)" strokeWidth="1" fill="none"/>
    <line x1="300" y1="102" x2="300" y2="140" stroke="rgba(197,154,82,0.3)" strokeWidth="0.7"/>
    <line x1="282" y1="121" x2="318" y2="121" stroke="rgba(197,154,82,0.3)" strokeWidth="0.7"/>

    {/* Far left tower */}
    <rect x="20" y="115" width="40" height="60" fill="url(#wallGrad)" stroke="rgba(197,154,82,0.3)" strokeWidth="1"/>
    <path d="M20,115 Q40,98 60,115" stroke="rgba(197,154,82,0.5)" strokeWidth="1.2" fill="rgba(197,154,82,0.1)"/>
    {/* Tower chatri (dome) */}
    <ellipse cx="40" cy="115" rx="12" ry="5" fill="rgba(197,154,82,0.2)" stroke="rgba(197,154,82,0.5)" strokeWidth="1"/>
    <line x1="40" y1="110" x2="40" y2="98" stroke="rgba(197,154,82,0.6)" strokeWidth="1"/>
    <circle cx="40" cy="96" r="3" fill="rgba(197,154,82,0.7)" />

    {/* Far right tower */}
    <rect x="340" y="115" width="40" height="60" fill="url(#wallGrad)" stroke="rgba(197,154,82,0.3)" strokeWidth="1"/>
    <path d="M340,115 Q360,98 380,115" stroke="rgba(197,154,82,0.5)" strokeWidth="1.2" fill="rgba(197,154,82,0.1)"/>
    <ellipse cx="360" cy="115" rx="12" ry="5" fill="rgba(197,154,82,0.2)" stroke="rgba(197,154,82,0.5)" strokeWidth="1"/>
    <line x1="360" y1="110" x2="360" y2="98" stroke="rgba(197,154,82,0.6)" strokeWidth="1"/>
    <circle cx="360" cy="96" r="3" fill="rgba(197,154,82,0.7)" />

    {/* Central main dome */}
    <ellipse cx="200" cy="80" rx="22" ry="9" fill="rgba(197,154,82,0.25)" stroke="rgba(197,154,82,0.6)" strokeWidth="1.2"/>
    <line x1="200" y1="71" x2="200" y2="52" stroke="rgba(197,154,82,0.7)" strokeWidth="1.5"/>
    <circle cx="200" cy="50" r="5" fill="rgba(197,154,82,0.8)" />
    <circle cx="200" cy="50" r="2.5" fill="rgba(232,193,122,0.9)" />

    {/* Battlements / merlons on top walls */}
    {[0,1,2,3,4,5,6,7].map((i) => (
      <rect key={i} x={145 + i*15} y="74" width="8" height="8" fill="rgba(197,154,82,0.3)" stroke="rgba(197,154,82,0.4)" strokeWidth="0.5"/>
    ))}
    {[0,1,2,3,4].map((i) => (
      <rect key={i} x={62 + i*14} y="94" width="7" height="7" fill="rgba(197,154,82,0.25)" stroke="rgba(197,154,82,0.35)" strokeWidth="0.5"/>
    ))}
    {[0,1,2,3,4].map((i) => (
      <rect key={i} x={262 + i*14} y="94" width="7" height="7" fill="rgba(197,154,82,0.25)" stroke="rgba(197,154,82,0.35)" strokeWidth="0.5"/>
    ))}

    {/* Main entrance gate */}
    <rect x="178" y="135" width="44" height="40" fill="rgba(100,29,45,0.4)" stroke="rgba(197,154,82,0.5)" strokeWidth="1"/>
    <path d="M178,135 Q200,118 222,135" stroke="rgba(197,154,82,0.6)" strokeWidth="1.5" fill="rgba(197,154,82,0.08)"/>

    {/* Decorative string lights */}
    <path d="M60,100 Q130,88 200,92 Q270,88 340,100" stroke="rgba(255,200,80,0.35)" strokeWidth="1" fill="none" strokeDasharray="2,4"/>
    {[80,120,160,200,240,280,320].map((x, i) => (
      <circle key={i} cx={x} cy={94 + Math.abs(x - 200) * 0.03} r="2" fill="rgba(255,220,80,0.5)" />
    ))}

    {/* Stars / sky dots */}
    {[[30,20],[370,15],[50,40],[350,35],[10,60],[390,55]].map(([sx,sy],i) => (
      <circle key={i} cx={sx} cy={sy} r="1.2" fill="rgba(197,154,82,0.5)" />
    ))}
  </svg>
);

/* ── Animated Map Pin ── */
const AnimatedMapPin: React.FC = () => (
  <div className="map-pin-wrap" aria-hidden="true">
    <div className="map-pin-pulse ring1" />
    <div className="map-pin-pulse ring2" />
    <div className="map-pin-pulse ring3" />
    <div className="map-pin-core">
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    </div>
  </div>
);

/* ── Jharokha Arch (decorative background element) ── */
const JharokhaArch: React.FC<{ className: string }> = ({ className }) => (
  <svg viewBox="0 0 120 200" fill="none" className={`jharokha-arch ${className}`} aria-hidden="true">
    {/* Arch */}
    <path d="M10,200 L10,80 Q10,10 60,10 Q110,10 110,80 L110,200" stroke="rgba(197,154,82,0.18)" strokeWidth="1.5" fill="rgba(197,154,82,0.03)"/>
    {/* Inner arch */}
    <path d="M22,200 L22,84 Q22,25 60,25 Q98,25 98,84 L98,200" stroke="rgba(197,154,82,0.1)" strokeWidth="1" fill="none"/>
    {/* Top dome */}
    <ellipse cx="60" cy="10" rx="18" ry="7" fill="rgba(197,154,82,0.1)" stroke="rgba(197,154,82,0.2)" strokeWidth="1"/>
    {/* Finial */}
    <line x1="60" y1="3" x2="60" y2="-10" stroke="rgba(197,154,82,0.2)" strokeWidth="1.5"/>
    <circle cx="60" cy="-12" r="4" fill="rgba(197,154,82,0.2)" />
    {/* Lattice pattern */}
    {[50,70,90,110,130,150,170,190].map((y, i) => (
      <line key={i} x1="22" y1={y} x2="98" y2={y} stroke="rgba(197,154,82,0.07)" strokeWidth="0.8"/>
    ))}
    <line x1="60" y1="25" x2="60" y2="200" stroke="rgba(197,154,82,0.07)" strokeWidth="0.8"/>
    {/* Side ornaments */}
    <circle cx="10" cy="80" r="4" fill="rgba(197,154,82,0.12)" />
    <circle cx="110" cy="80" r="4" fill="rgba(197,154,82,0.12)" />
  </svg>
);

const VenueDetails: React.FC = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = WEDDING.fullAddress;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <div className="venue-wrapper page-wrapper">
      <Navigation />

      {/* Floating petals */}
      <FloatingPetals />

      {/* Warm pastel background */}
      <div className="venue-bg" />

      {/* Jharokha arch decorations */}
      <div className="venue-deco" aria-hidden="true">
        <JharokhaArch className="arch-left" />
        <JharokhaArch className="arch-right" />
        <div className="deco-arch-left" />
        <div className="deco-arch-right" />
      </div>

      {/* Marigold decorations */}
      <MariGold x={2} y={10} size={48} delay={0} />
      <MariGold x={91} y={8} size={42} delay={1.2} />
      <MariGold x={4} y={70} size={36} delay={0.7} />
      <MariGold x={89} y={68} size={40} delay={1.5} />

      <motion.div
        className="venue-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="venue-header">
          <div className="venue-top-ornament" aria-hidden="true">
            <svg viewBox="0 0 320 60" fill="none">
              <path d="M0,60 Q80,5 160,5 Q240,5 320,60" stroke="#C59A52" strokeWidth="1.5" fill="none" opacity="0.7"/>
              <path d="M20,60 Q90,20 160,20 Q230,20 300,60" stroke="#C59A52" strokeWidth="1" fill="none" opacity="0.4"/>
              <circle cx="160" cy="5" r="8" fill="#C59A52" opacity="0.9"/>
              <circle cx="160" cy="5" r="4" fill="#FFF7E9" opacity="0.7"/>
              {[40,80,120,160,200,240,280].map((x, i) => (
                <circle key={i} cx={x} cy={35 - Math.abs(x - 160) * 0.15} r={i === 3 ? 4 : 2.5} fill="#C59A52" opacity="0.5"/>
              ))}
              {/* Lotus tip */}
              <path d="M152,5 Q156,-8 160,-12 Q164,-8 168,5 Q164,10 160,8 Q156,10 152,5Z" fill="#C59A52" opacity="0.6"/>
            </svg>
          </div>
          <p className="venue-label">Wedding Venue</p>
          <h1 className="venue-heading">Where Our Forever Begins</h1>
          <div className="ornament">
            <span style={{color:'var(--champagne-gold, #C9A84C)', fontSize:'1.2rem'}}>✦</span>
          </div>
        </motion.div>

        {/* Haveli Illustration */}
        <motion.div variants={itemVariants} className="venue-haveli-wrap">
          <HaveliIllustration />
        </motion.div>

        {/* Main Venue Card */}
        <motion.div variants={itemVariants} className="venue-main-card">
          {/* Venue Name with animated pin */}
          <div className="venue-name-block">
            <AnimatedMapPin />
            <h2 className="venue-name">{WEDDING.venue}</h2>
          </div>

          {/* Address — styled with gold dot separators */}
          <div className="venue-address-block">
            <div className="venue-address-line-wrap">
              <span className="addr-dot" aria-hidden="true">✦</span>
              <p className="venue-address-line">{WEDDING.village}</p>
            </div>
            <div className="venue-address-line-wrap">
              <span className="addr-dot" aria-hidden="true">✦</span>
              <p className="venue-address-line">District {WEDDING.district}</p>
            </div>
            <div className="venue-address-line-wrap">
              <span className="addr-dot" aria-hidden="true">✦</span>
              <p className="venue-address-line">{WEDDING.state} – {WEDDING.pin}</p>
            </div>
            <div className="venue-address-line-wrap">
              <span className="addr-dot" aria-hidden="true">✦</span>
              <p className="venue-address-line">{WEDDING.country}</p>
            </div>
            {/* Hindi address */}
            <p className="venue-address-hindi" lang="hi">
              कुमारो का वास, गुड़ा पृथ्वीराज, जिला पाली, राजस्थान
            </p>
          </div>

          {/* Date & Time */}
          <div className="venue-datetime-row">
            <div className="venue-info-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
              <span>{WEDDING.date}</span>
            </div>
            <div className="venue-info-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
              </svg>
              <span>{WEDDING.time} IST</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="venue-actions">
            <a
              href={WEDDING.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal venue-directions-btn"
              id="get-directions-btn"
              aria-label="Get directions to the venue on Google Maps"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M21.71 11.29l-9-9a1 1 0 00-1.42 0l-9 9a1 1 0 000 1.42l9 9a1 1 0 001.42 0l9-9a1 1 0 000-1.42zM14 14.5V12h-4v3H8v-4a1 1 0 011-1h5V7.5l3.5 3.5-3.5 3.5z"/>
              </svg>
              <span>Get Directions</span>
            </a>

            <button
              id="copy-address-btn"
              className="btn-outline venue-copy-btn"
              onClick={handleCopyAddress}
              aria-label="Copy venue address to clipboard"
            >
              {copied ? (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Decorative Info Cards Row */}
        <motion.div variants={itemVariants} className="venue-info-cards">
          {[
            { icon: '🏛️', title: 'The Venue', desc: 'Kumaro Ka Vaas, a traditional Rajasthani haveli setting filled with royal heritage and warmth.' },
            { icon: '📍', title: 'Location', desc: 'Guda Prithviraj village, District Pali, Rajasthan — the heart of royal Rajputana.' },
            { icon: '🌸', title: 'Atmosphere', desc: 'An intimate and blessed celebration surrounded by family, love, and tradition.' },
          ].map((card, i) => (
            <div key={i} className="venue-info-card">
              <div className="vic-icon" aria-hidden="true">{card.icon}</div>
              <h3 className="vic-title">{card.title}</h3>
              <p className="vic-desc">{card.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants} className="venue-cta">
          <button
            id="view-invitation-btn"
            className="btn-royal"
             onClick={() => navigate('/celebrations/haldi')}
            aria-label="View the formal wedding invitation"
          >
            <span>View Wedding Invitation</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VenueDetails;
