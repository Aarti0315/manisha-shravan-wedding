import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '../components/Navigation';
import { WEDDING } from '../config/wedding';
import '../styles/ScratchCard.css';

interface Firework {
  id: number; x: number; y: number; color: string;
}

const ScratchCard: React.FC = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const revealedRef = useRef(false);
  const fireworkIdRef = useRef(0);

  const CARD_WIDTH = 340;
  const CARD_HEIGHT = 200;

  // Initialize canvas scratch overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    canvas.width = CARD_WIDTH;
    canvas.height = CARD_HEIGHT;

    // Gold gradient scratch surface
    const grad = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    grad.addColorStop(0, '#9B7035');
    grad.addColorStop(0.3, '#C59A52');
    grad.addColorStop(0.5, '#E8C17A');
    grad.addColorStop(0.7, '#C59A52');
    grad.addColorStop(1, '#9B7035');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

    // Scratch texture pattern
    for (let i = 0; i < 800; i++) {
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '155,112,53' : '232,193,122'}, 0.3)`;
      ctx.lineWidth = Math.random() * 1.5;
      ctx.beginPath();
      const x = Math.random() * CARD_WIDTH;
      const y = Math.random() * CARD_HEIGHT;
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.random() * 20 - 10, y + Math.random() * 4 - 2);
      ctx.stroke();
    }

    // "Scratch Here" text
    ctx.fillStyle = 'rgba(100,29,45,0.6)';
    ctx.font = 'bold 18px serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ Scratch Here ✦', CARD_WIDTH / 2, CARD_HEIGHT / 2 - 8);
    ctx.font = '13px serif';
    ctx.fillStyle = 'rgba(100,29,45,0.4)';
    ctx.fillText('Reveal the Date', CARD_WIDTH / 2, CARD_HEIGHT / 2 + 16);
  }, []);

  const getCanvasPos = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const scratch = useCallback((x: number, y: number) => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    // Calculate scratch percentage
    const imageData = ctx.getImageData(0, 0, CARD_WIDTH, CARD_HEIGHT);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) transparent++;
    }
    const pct = (transparent / (CARD_WIDTH * CARD_HEIGHT)) * 100;
    setScratchPercent(Math.min(pct, 100));

    if (pct > 55 && !revealedRef.current) {
      revealedRef.current = true;
      triggerReveal();
    }
  }, []);

  const handleMouseDown = () => setIsScratching(true);
  const handleMouseUp = () => setIsScratching(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    const { x, y } = getCanvasPos(canvasRef.current!, e.clientX, e.clientY);
    scratch(x, y);
  }, [isScratching, scratch]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const t = e.touches[0];
    const { x, y } = getCanvasPos(canvasRef.current!, t.clientX, t.clientY);
    scratch(x, y);
  }, [scratch]);

  const triggerReveal = () => {
    setRevealed(true);
    setShowCelebration(true);
    // Launch fireworks
    const colors = ['#C59A52', '#E8C17A', '#FF6B6B', '#4ECDC4', '#FF8C94', '#fff'];
    let count = 0;
    const launch = () => {
      if (count >= 20) return;
      setFireworks(prev => [...prev, {
        id: fireworkIdRef.current++,
        x: 20 + Math.random() * 60,
        y: 10 + Math.random() * 50,
        color: colors[Math.floor(Math.random() * colors.length)],
      }]);
      count++;
      setTimeout(launch, 200 + Math.random() * 300);
    };
    setTimeout(launch, 100);
  };

  const handleRevealBtn = () => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    // Clear canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d')!;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
    }
    setScratchPercent(100);
    triggerReveal();
  };

  return (
    <div className="scratch-wrapper page-wrapper">
      <Navigation />

      <div className="scratch-bg" />

      {/* Fireworks */}
      {fireworks.map(fw => (
        <div
          key={fw.id}
          className="firework"
          style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
          onAnimationEnd={() => setFireworks(prev => prev.filter(f => f.id !== fw.id))}
        >
          {Array.from({length: 12}).map((_, i) => (
            <div
              key={i}
              className="firework-particle"
              style={{
                background: fw.color,
                transform: `rotate(${i * 30}deg)`,
                boxShadow: `0 0 6px ${fw.color}`,
              }}
            />
          ))}
        </div>
      ))}

      <div className="scratch-content">
        <motion.div
          className="scratch-intro"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="scratch-teaser">✦ A little surprise awaits... ✦</p>
          <h1 className="scratch-heading">Discover Our Special Day</h1>
          <p className="scratch-instruction">Scratch to reveal our wedding date</p>
        </motion.div>

        {/* The Scratch Card */}
        <motion.div
          className="scratch-card-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {/* Date beneath */}
          <div className="date-beneath">
            <p className="date-beneath-day">Monday</p>
            <p className="date-beneath-number">15</p>
            <p className="date-beneath-month">February</p>
            <p className="date-beneath-year">2027</p>
          </div>

          {/* Scratch Canvas */}
          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${revealed ? 'faded' : ''}`}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={(e) => { e.preventDefault(); setIsScratching(true); }}
            onTouchEnd={() => setIsScratching(false)}
            onTouchMove={handleTouchMove}
            style={{ width: '100%', maxWidth: `${CARD_WIDTH}px`, height: 'auto', cursor: 'crosshair', touchAction: 'none' }}
            aria-label="Scratch card - scratch to reveal the wedding date"
            role="img"
          />

          {/* Progress bar */}
          <div className="scratch-progress" aria-label={`${Math.round(scratchPercent)}% revealed`}>
            <div className="scratch-progress-fill" style={{ width: `${scratchPercent}%` }} />
          </div>
        </motion.div>

        {/* Reveal Button */}
        {!revealed && (
          <motion.button
            id="reveal-date-btn"
            className="btn-outline"
            onClick={handleRevealBtn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            aria-label="Reveal the date without scratching"
          >
            Reveal Date
          </motion.button>
        )}

        {/* Celebration Message */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              className="celebration-msg"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
            >
              <p className="celebration-title">🎊 Mark Your Calendars! 🎊</p>
              <p className="celebration-sub">
                {WEDDING.bride} & {WEDDING.groom} are getting married on
              </p>
              <p className="celebration-date">{WEDDING.date}</p>
              <p className="celebration-day">{WEDDING.day} • {WEDDING.time}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button */}
        <AnimatePresence>
          {revealed && (
            <motion.button
              id="continue-to-venue-btn"
              className="btn-royal"
              onClick={() => navigate('/venue')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span>Continue to Venue</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ScratchCard;
