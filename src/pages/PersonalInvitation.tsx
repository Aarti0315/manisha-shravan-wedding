import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import Navigation from '../components/Navigation';
import { useAppContext } from '../context/AppContext';
import { saveGuestVisit } from '../lib/supabase';
import { WEDDING } from '../config/wedding';
import '../styles/PersonalInvitation.css';

type Phase = 'input' | 'saving' | 'envelope' | 'letter';

/* ── Framer Motion Variants ───────────────────────────────────────── */
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  exit:   { opacity: 0, y: -30, scale: 0.96, transition: { duration: 0.4 } },
};

const envelopeVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.7, y: 60 },
  visible: { opacity: 1, scale: 1,   y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, scale: 0.9, y: -40, transition: { duration: 0.4 } },
};

const letterVariants: Variants = {
  hidden:  { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -40, transition: { duration: 0.3 } },
};

const flapVariants: Variants = {
  closed: { rotateX: 0 },
  open:   { rotateX: -180, transition: { duration: 0.9, ease: 'easeInOut', delay: 0.5 } },
};


const GENERAL_MESSAGE = `Some moments become even more beautiful when shared with the people who matter most, and our wedding is one such moment. ❤️

As we begin this beautiful new journey together, we would love to have you by our side to celebrate the laughter, happiness and countless memories that await us.

So get ready for a little celebration, lots of smiles, music, dance and unforgettable moments!

Your presence and blessings will make our special day even more meaningful.

With love,
Manisha & Shravan ❤️`;




/* ── Component ────────────────────────────────────────────────────── */
const PersonalInvitation: React.FC = () => {
  const navigate = useNavigate();
  const { setGuestName } = useAppContext();

  const [phase, setPhase] = useState<Phase>('input');
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [savedName, setSavedName] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const [flapOpen, setFlapOpen] = useState(false);

  /* ── handlers ───────────────────────────────────────────────────── */
 const handleSubmit = async () => {
  const first = firstName.trim();
  const last = lastName.trim();

 if (first.length < 2 || last.length < 2) {
  setNameError('Please enter both your first name and last name.');
  return;
}

if (!guestMessage.trim()) {
  setNameError('A little blessing from you would make our day even more special. ❤️');
  return;
}

  const fullName = `${first} ${last}`;

  setNameError('');
  setPhase('saving');
  setSavedName(fullName);
  setGuestName(fullName);

const result = await saveGuestVisit(fullName, guestMessage);

if (!result.success) {
  setNameError('Your blessing could not be saved. Please try again.');
  setPhase('input');
  return;
}

  setPhase('envelope');

  // Open flap after 2.5s, switch to letter at 4s
  setTimeout(() => setFlapOpen(true), 2500);
  setTimeout(() => setPhase('letter'), 4000);
};

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };


  /* ── Render ─────────────────────────────────────────────────────── */
  return (
    <div className="pi-wrapper">
      {/* Decorative background blobs */}
      <div className="pi-bg-deco" aria-hidden="true">
        <div className="pi-deco-blob pi-deco-blob--tl" />
        <div className="pi-deco-blob pi-deco-blob--br" />
        {/* Floral corner SVGs */}
        <svg className="pi-corner pi-corner--tl" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.18" fill="#C9A84C">
            <circle cx="20" cy="20" r="8"/>
            <circle cx="40" cy="10" r="5"/>
            <circle cx="10" cy="40" r="5"/>
            <ellipse cx="35" cy="35" rx="14" ry="6" transform="rotate(-45 35 35)"/>
            <ellipse cx="35" cy="35" rx="14" ry="6" transform="rotate(45 35 35)"/>
            <circle cx="35" cy="35" r="4"/>
            <line x1="0" y1="60" x2="60" y2="0" stroke="#C9A84C" strokeWidth="1" opacity="0.4"/>
          </g>
        </svg>
        <svg className="pi-corner pi-corner--br" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.18" fill="#C9A84C" transform="rotate(180 60 60)">
            <circle cx="20" cy="20" r="8"/>
            <circle cx="40" cy="10" r="5"/>
            <circle cx="10" cy="40" r="5"/>
            <ellipse cx="35" cy="35" rx="14" ry="6" transform="rotate(-45 35 35)"/>
            <ellipse cx="35" cy="35" rx="14" ry="6" transform="rotate(45 35 35)"/>
            <circle cx="35" cy="35" r="4"/>
          </g>
        </svg>
      </div>

      <AnimatePresence mode="wait">

        {/* ═══════════════════════════════════════
            INPUT PHASE
        ═══════════════════════════════════════ */}
        {phase === 'input' && (
          <motion.div
            key="input"
            className="pi-center-stage"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="pi-card">
              {/* Top Ornament */}
              <div className="pi-ornament-top" aria-hidden="true">
                <svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg" className="pi-ornament-svg">
                  <defs>
                    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%"   stopColor="#9B7A28"/>
                      <stop offset="50%"  stopColor="#C9A84C"/>
                      <stop offset="100%" stopColor="#E8C860"/>
                    </linearGradient>
                  </defs>
                  {/* Arch */}
                  <path d="M 20 55 Q 100 5 180 55" stroke="url(#goldGrad)" strokeWidth="1.5" fill="none"/>
                  <path d="M 30 55 Q 100 15 170 55" stroke="url(#goldGrad)" strokeWidth="0.8" fill="none" opacity="0.5"/>
                  {/* Lotus center */}
                  <ellipse cx="100" cy="30" rx="8"  ry="5"  fill="url(#goldGrad)" opacity="0.9"/>
                  <ellipse cx="100" cy="30" rx="12" ry="4"  fill="none" stroke="url(#goldGrad)" strokeWidth="1"/>
                  <ellipse cx="100" cy="30" rx="16" ry="3"  fill="none" stroke="url(#goldGrad)" strokeWidth="0.6" opacity="0.6"/>
                  {/* Side stars */}
                  <text x="55"  y="45" fontSize="10" fill="url(#goldGrad)" textAnchor="middle">✦</text>
                  <text x="145" y="45" fontSize="10" fill="url(#goldGrad)" textAnchor="middle">✦</text>
                  {/* Horizontal rule */}
                  <line x1="10" y1="57" x2="90"  y2="57" stroke="url(#goldGrad)" strokeWidth="0.8" opacity="0.6"/>
                  <line x1="110" y1="57" x2="190" y2="57" stroke="url(#goldGrad)" strokeWidth="0.8" opacity="0.6"/>
                  <circle cx="100" cy="57" r="2" fill="url(#goldGrad)"/>
                </svg>
              </div>

              <h1 className="pi-title">A Little Blessing, A Lifetime of Love</h1>
              <p className="pi-subtitle">
                Share your love and blessings as we begin our forever.
              </p>

            <div className="pi-input-group">
  <input
    className={`pi-input ${nameError ? 'pi-input--error' : ''}`}
    type="text"
    placeholder="Enter Your First Name"
    value={firstName}
    onChange={(e) => {
      setFirstName(e.target.value);
      if (nameError) setNameError('');
    }}
    onKeyDown={handleKeyDown}
    autoComplete="given-name"
    aria-label="Your first name"
    maxLength={40}
  />

  <input
    className={`pi-input ${nameError ? 'pi-input--error' : ''}`}
    type="text"
    placeholder="Enter Your Last Name"
    value={lastName}
    onChange={(e) => {
      setLastName(e.target.value);
      if (nameError) setNameError('');
    }}
    onKeyDown={handleKeyDown}
    autoComplete="family-name"
    aria-label="Your last name"
    maxLength={40}
  />

  {nameError && <p className="pi-error-msg" role="alert">{nameError}</p>}
</div>
        <div className="pi-input-group">
  <textarea
    className="pi-input pi-message-input"
    placeholder="Write your blessings or a special message for us ."
    value={guestMessage}
    onChange={(e) => setGuestMessage(e.target.value)}
    rows={4}
    maxLength={1000}
    aria-label="Your blessings or message"
  />
</div>
              <p className="pi-privacy-note" id="pi-privacy">
                ✦ Your name and message will be saved privately for Manisha & Shravan.
              </p>

              <button
                className="pi-submit-btn"
                onClick={handleSubmit}
              disabled={
  firstName.trim().length < 2 ||
  lastName.trim().length < 2 ||
  guestMessage.trim().length === 0
}
              >
               Send Your Blessings ✦
              </button>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════
            SAVING PHASE
        ═══════════════════════════════════════ */}
        {phase === 'saving' && (
          <motion.div
            key="saving"
            className="pi-center-stage"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="pi-loading">
              <div className="pi-loading-text">Preparing your invitation</div>
              <div className="pi-dots" aria-label="Loading">
                <span className="pi-dot" />
                <span className="pi-dot" />
                <span className="pi-dot" />
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════
            ENVELOPE PHASE
        ═══════════════════════════════════════ */}
        {phase === 'envelope' && (
          <motion.div
            key="envelope"
            className="pi-center-stage"
            variants={envelopeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="envelope-wrap" style={{ perspective: '1000px' }}>
              {/* Envelope body (back) */}
              <div className="envelope-body">

                {/* Animated flap */}
                <motion.div
                  className="envelope-flap"
                  variants={flapVariants}
                  initial="closed"
                  animate={flapOpen ? 'open' : 'closed'}
                  style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                />

                {/* Envelope face content */}
                <div className="envelope-face">
                  <div className="envelope-to-label">To,</div>
                  <div className="envelope-name">{savedName}</div>
                  <div className="envelope-from">
                    With love — {WEDDING.bride} &amp; {WEDDING.groom}
                  </div>
                </div>

                {/* Wax seal */}
                <div className="wax-seal" aria-label="Wax seal">
                  <span className="wax-seal-monogram">MS</span>
                </div>
              </div>

              <p className="envelope-hint" aria-live="polite">
                {flapOpen ? 'Opening your invitation…' : 'Your invitation has arrived ✦'}
              </p>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════
            LETTER PHASE
        ═══════════════════════════════════════ */}
        {phase === 'letter' && (
          <motion.div
            key="letter"
            className="pi-center-stage pi-center-stage--letter"
            variants={letterVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Navigation />

            <div className="letter-wrap">
              {/* Floral border decoration */}
              <div className="letter-border-deco" aria-hidden="true">
                <span className="lbd-corner lbd-corner--tl">❧</span>
                <span className="lbd-corner lbd-corner--tr">❧</span>
                <span className="lbd-corner lbd-corner--bl">❧</span>
                <span className="lbd-corner lbd-corner--br">❧</span>
                <span className="lbd-top">✦ ❁ ✦ ❁ ✦ ❁ ✦ ❁ ✦</span>
                <span className="lbd-bottom">✦ ❁ ✦ ❁ ✦ ❁ ✦ ❁ ✦</span>
              </div>

              <div className="letter-content">
                {/* Header ornament */}
                <div className="letter-header-ornament" aria-hidden="true">
                  <svg viewBox="0 0 160 32" xmlns="http://www.w3.org/2000/svg" className="letter-ornament-svg">
                    <line x1="0" y1="16" x2="55" y2="16" stroke="#C9A84C" strokeWidth="0.8" opacity="0.7"/>
                    <text x="80" y="20" fontSize="12" fill="#C9A84C" textAnchor="middle">✦</text>
                    <line x1="105" y1="16" x2="160" y2="16" stroke="#C9A84C" strokeWidth="0.8" opacity="0.7"/>
                  </svg>
                </div>

                <p className="letter-salutation">Dear {savedName},</p>

                <p
  className="letter-body-para"
  style={{ whiteSpace: 'pre-line' }}
>
 {GENERAL_MESSAGE}
</p>

                
                

                <div className="letter-sign">
                  <div className="letter-sign-closing">With love and blessings,</div>
                  <div className="letter-sign-names">
                    {WEDDING.bride} &amp; {WEDDING.groom}
                  </div>
                  <div className="letter-sign-ornament" aria-hidden="true">✦</div>
                </div>
              </div>

              {/* CTA */}
              <div className="letter-cta">
                <button
                  className="pi-submit-btn"
                  onClick={() => navigate('/celebration')}
                >
                  Continue to Celebration ✦
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};

export default PersonalInvitation;
