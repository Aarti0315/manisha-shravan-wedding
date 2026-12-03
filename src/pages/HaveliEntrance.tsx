import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import '../styles/HaveliEntrance.css';
import palaceImage from '../assets/palace.webp';
import palaceOpeningBg from '../assets/royal_haveli_courtyard_portrait.webp';
import palaceDoorLeft from '../assets/palace_door_left.webp';
import palaceDoorRight from '../assets/palace_door_right.webp';
import palaceEntranceFrame from '../assets/palace_entrance_frame.webp';
type Scene = 'cinematic' | 'doors' | 'opening' | 'open' | 'transitioning';

interface Petal {
  id: number; x: number; delay: number; duration: number; size: number; color: string;
}

const PETALS: Petal[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 7,
  size: 8 + Math.random() * 12,
  color: ['#F5C0C8','#FFCBA4','#E8D5A3','#FDDDE6','#FFE0D0','#F0D5C8'][i % 6],
}));

const HaveliEntrance: React.FC = () => {
  const navigate = useNavigate();
  const { setHasInteracted, setMusicEnabled } = useAppContext();
  const [scene, setScene] = useState<Scene>('cinematic');
  
  const cinematicTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Preload entrance images while the cinematic scene plays
  useEffect(() => {
    const imagesToPreload = [
      palaceImage,
      palaceOpeningBg,
      palaceDoorLeft,
      palaceDoorRight,
      palaceEntranceFrame,
    ];

    const preloadedImages = imagesToPreload.map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });

    // Keep image references alive until the effect is cleaned up
    cinematicTimer.current = setTimeout(() => setScene('doors'), 7000);

    return () => {
      if (cinematicTimer.current) clearTimeout(cinematicTimer.current);
      preloadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, []);

const handleEnter = () => {
  if (scene !== 'doors') return;

  setHasInteracted(true);
  setMusicEnabled(true);
  setScene('opening');

  setTimeout(() => setScene('open'), 3800);

  setTimeout(() => {
    setScene('transitioning');
    setTimeout(() => navigate('/announcement'), 1800);
  }, 6200);
};

  return (
    <div className="haveli-wrapper">
      {/* Floating petals */}
      <div className="entrance-petals" aria-hidden="true">
        {PETALS.map(p => (
          <div
            key={p.id}
            className="entrance-petal"
            style={{
              left: `${p.x}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              width: p.size, height: p.size,
              background: p.color,
            }}
          />
        ))}
      </div>

      {/* ══ CINEMATIC PALACE SCENE ══ */}
      <AnimatePresence>
        {scene === 'cinematic' && (
          <motion.div
            className="cinematic-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            aria-label="Cinematic palace opening"
          >
            {/* Sky */}
            <div className="cin-sky" />
            {/* Sun glow */}
            <div className="cin-sun" />
            {/* Mountains / horizon */}
            <div className="cin-horizon" />

            {/* Palace — zooming towards viewer */}
 <motion.div
  className="cin-palace"
  style={{ transformOrigin: '50% 68%' }}
  animate={{ scale: [1, 2.4], y: [0, -25] }}
  transition={{ duration: 6, ease: 'easeInOut' }}
>
              {/* Palace SVG illustration */}
              <img
  src={palaceImage}
  alt="Royal Rajasthani haveli entrance"
  className="cin-palace-image"
/>
            </motion.div>

           

            {/* Text overlay */}
            <motion.div
              className="cin-text-overlay"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2 }}
            >
              <p className="cin-hindi" lang="hi">पधारो म्हारे देश</p>
              <p className="cin-tagline">A Royal Celebration Awaits</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

     
      
      
      
      {/* ══ PALACE ENTRANCE SCENE ══ */}
      <AnimatePresence>
        {(scene === 'doors' || scene === 'opening' || scene === 'open' || scene === 'transitioning') && (
          <motion.div
            className="doors-scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'fixed',
              inset: 0,
              overflow: 'hidden',
              background: '#29140E',
              zIndex: 20,
            }}
          >
{/* Courtyard background - still cinematic reveal */}
{(scene === 'opening' || scene === 'open' || scene === 'transitioning') && (
  <img
    src={palaceOpeningBg}
    alt="Royal haveli courtyard"
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      objectPosition: 'center center',
      transform: 'translateY(20px) scale(1)',
      transformOrigin: 'center center',
      zIndex: 0,
    }}
  />
)}
            {/* ZOOMED PALACE AND DOOR LAYERS */}
            <motion.div
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: '50% 65%',
                perspective: '1200px',
                transformStyle: 'preserve-3d',
                zIndex: 1,
              }}
              initial={{ scale: 2.8, y: -35 }}
              animate={{ scale: 2.8, y: -35}}
            >

            

              {/* Pink floral arch */}
              <img
                src={palaceEntranceFrame}
                alt="Pink floral palace entrance"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              />

              {/* Left wooden door */}
              <motion.img
                src={palaceDoorLeft}
                alt=""
                initial={{ rotateY: 0 }}
                animate={{
                  rotateY: scene === 'doors' ? 0 : -105,
                }}
                transition={{
                  duration: 3.8,
                  ease: [0.45, 0, 0.55, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '35.8% 65%',
                  backfaceVisibility: 'hidden',
                  zIndex: 2,
                }}
              />

              {/* Right wooden door */}
              <motion.img
                src={palaceDoorRight}
                alt=""
                initial={{ rotateY: 0 }}
                animate={{
                  rotateY: scene === 'doors' ? 0 : 105,
                }}
                transition={{
                  duration: 3.8,
                  ease: [0.45, 0, 0.55, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformOrigin: '64.2% 65%',
                  backfaceVisibility: 'hidden',
                  zIndex: 3,
                }}
              />

            </motion.div>

            {/* Invitation text - stays outside zoom */}
            {scene === 'doors' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{
                  position: 'absolute',
                  top: '53%',
                  left: 0,
                  right: 0,
                  textAlign: 'center',
                  zIndex: 5,
                  pointerEvents: 'none',
                }}
              >
                <p className="doors-heading">
                  Our Forever Begins
                </p>
                <p className="doors-subheading">
                  A celebration of love, laughter &amp; togetherness
                </p>
              </motion.div>
            )}

            {/* Tap to Open button */}
            {scene === 'doors' && (
              <motion.div
                className="ds-enter-cta"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.7 }}
                style={{
                  position: 'absolute',
                  bottom: '20%',
                  left: 0,
                  right: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  zIndex: 10,
                }}
              >
                <button
                  className="ds-enter-btn"
                  onClick={handleEnter}
                  aria-label="Open the palace doors"
                  id="open-invitation-btn"
                >
                  <span className="ds-btn-ornament">✦</span>
                  <span>Tap to Open</span>
                  <span className="ds-btn-ornament">✦</span>
                </button>

                <p className="ds-tap-hint">
                  Tap to open the palace doors
                </p>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>


      {/* Page transition */}
      <AnimatePresence>
        {scene === 'transitioning' && (
          <motion.div
            className="page-transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default HaveliEntrance;
