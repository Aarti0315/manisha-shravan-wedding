
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import { CELEBRATIONS, WEDDING, type Celebration } from '../config/wedding';
import '../styles/WeddingCelebrations.css';
import haldiArtwork from '../assets/haldi-artwork.webp';
import sangeetArtwork from '../assets/sangeet-artwork.webp';
import weddingArtwork from '../assets/wedding_artwork.webp';
import { jsPDF } from 'jspdf';


const WeddingCelebrations: React.FC = () => {
  const navigate = useNavigate();
  const { ceremonyId } = useParams<{ ceremonyId: string }>();

  const ceremony: Celebration | undefined = CELEBRATIONS.find(
    (item) => item.id === ceremonyId
  );

  useEffect(() => {
    if (!ceremony) {
      navigate('/celebrations/haldi', { replace: true });
    }
  }, [ceremony, navigate]);

  if (!ceremony) return null;

  const currentIndex = CELEBRATIONS.findIndex(
    (item) => item.id === ceremony.id
  );

  const isWedding = ceremony.id === 'wedding';
const downloadInvitation = async () => {
  const images = [
    { src: haldiArtwork, name: 'Haldi' },
    { src: sangeetArtwork, name: 'Sangeet' },
    { src: weddingArtwork, name: 'Wedding' },
  ];

  try {
    const loadedImages = await Promise.all(
      images.map(({ src, name }) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const image = new Image();

          image.onload = () => resolve(image);
          image.onerror = () =>
            reject(new Error(`Could not load ${name} artwork`));

          image.src = src;
        })
      )
    );

    const firstImage = loadedImages[0];

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [firstImage.naturalWidth, firstImage.naturalHeight],
    });

    loadedImages.forEach((image, index) => {
      const width = image.naturalWidth;
      const height = image.naturalHeight;

      if (index > 0) {
        pdf.addPage([width, height], 'portrait');
      }

      pdf.addImage(image, 'PNG', 0, 0, width, height);
    });

    pdf.save('Aarti-and-Prakash-Wedding-Invitation.pdf');
  } catch (error) {
    console.error('Invitation download failed:', error);
    alert('Sorry, the invitation PDF could not be downloaded. Please try again.');
  }
};
const nextPage = () => {
  if (currentIndex < CELEBRATIONS.length - 1) {
    navigate(`/celebrations/${CELEBRATIONS[currentIndex + 1].id}`);
  } else {
    navigate('/personal-invitation');
  }
};
  const previousPage = () => {
    if (currentIndex > 0) {
      navigate(`/celebrations/${CELEBRATIONS[currentIndex - 1].id}`);
    } else {
      navigate('/venue');
    }
  };

  const pageStyle = {
    '--event-accent': ceremony.accentColor,
    '--event-color': ceremony.color,
  } as React.CSSProperties;

  // Special invitation-style layout for Haldi only
  if (ceremony.id === 'haldi') {
    return (
      <div className="haldi-artwork-page">
        <motion.div
         key={ceremony.id}
          className="haldi-artwork-frame"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        >
          <img
            src={haldiArtwork}
            alt="Aarti and Prakash's Haldi Ceremony invitation"
            className="haldi-artwork-image"
          />

          {/* Floating flower petals */}
          <div className="haldi-floating-petals" aria-hidden="true">
            <span>✿</span>
            <span>✽</span>
            <span>✿</span>
            <span>✽</span>
            <span>✿</span>
          </div>

          {/* Clickable areas over the artwork buttons */}
          <button
            className="haldi-artwork-prev"
            onClick={previousPage}
            aria-label="Previous page"
          />

          <button
            className="haldi-artwork-next"
            onClick={nextPage}
            aria-label="Next ceremony"
          />
        </motion.div>
      </div>
    );
  }

  // Special invitation-style layout for Sangeet only
  if (ceremony.id === 'sangeet') {
    return (
      <div className="sangeet-artwork-page">
        <motion.div
         key={ceremony.id}
          className="sangeet-artwork-frame"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        >
          <img
            src={sangeetArtwork}
            alt="Aarti and Prakash's Sangeet Night invitation"
            className="sangeet-artwork-image"
          />

          {/* Floating golden sparkles */}
          <div className="sangeet-floating-sparkles" aria-hidden="true">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>✧</span>
          </div>

          {/* Clickable areas over artwork navigation */}
          <button
            className="sangeet-artwork-prev"
            onClick={previousPage}
            aria-label="Previous ceremony"
          />

          <button
            className="sangeet-artwork-next"
            onClick={nextPage}
            aria-label="Next ceremony"
          />
        </motion.div>
      </div>
    );
  }
// Special invitation-style layout for Wedding only

// Special invitation-style layout for Wedding only
if (ceremony.id === 'wedding') {
  return (
    <div className="wedding-artwork-page">
      <motion.div
        key={ceremony.id}
        className="wedding-artwork-frame"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 3, ease: 'easeInOut' }}
      >
        <img
          src={weddingArtwork}
          alt="Aarti and Prakash's Wedding Ceremony invitation"
          className="wedding-artwork-image"
        />

        {/* Previous button inside artwork */}
        <button
          className="wedding-artwork-prev"
          onClick={previousPage}
          aria-label="Previous ceremony"
        />

        {/* Next Page button inside artwork */}
        <button
          className="wedding-artwork-next"
          onClick={nextPage}
          aria-label="Next page"
        />
      </motion.div>

      {/* Separate Download Invitation button */}
      <button
        className="wedding-next-page-button"
        onClick={downloadInvitation}
      >
        Download Invitation ↓
      </button>
    </div>
  );
}


  return (
    <div
      className="celebrations-wrapper"
      data-ceremony={ceremony.id}
      style={pageStyle}
    >
      <div
        className="cel-bg"
        style={{ background: ceremony.bgGradient }}
      />

      <Navigation />

      <main className="cel-content">

        {/* Ceremony heading */}
        <motion.header
          className="cel-header"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="cel-header-ornament" aria-hidden="true">
            <svg
              viewBox="0 0 320 60"
              className="cel-orn-svg"
              fill="none"
            >
              <path
                d="M20 45 Q160 -15 300 45"
                stroke={ceremony.accentColor}
                strokeWidth="1.5"
              />
              <path
                d="M55 45 Q160 5 265 45"
                stroke={ceremony.accentColor}
                strokeWidth="1"
                opacity="0.5"
              />
              <circle
                cx="160"
                cy="15"
                r="7"
                fill={ceremony.accentColor}
              />
              <circle
                cx="160"
                cy="15"
                r="3"
                fill="#FFF8F0"
              />
            </svg>
          </div>

          <p className="cel-label">
            A Celebration of Love
          </p>

          <h1 className="cel-heading">
            {ceremony.title}
          </h1>

          <p className="cel-subheading">
            {ceremony.description}
          </p>

          <p className="cel-label-hindi" lang="hi">
            {ceremony.titleHindi}
          </p>
        </motion.header>

        {/* Ceremony progress */}
        <div className="cel-progress">
          {CELEBRATIONS.map((item, index) => (
            <div
              key={item.id}
              className={`cel-progress-step ${
                index === currentIndex ? 'active' : ''
              }`}
            >
              <span className="cel-progress-number">
                0{index + 1}
              </span>
              <span>{item.title}</span>
            </div>
          ))}
        </div>

        {/* Main ceremony card */}
        <motion.section
          className="cel-event-card"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >

          {/* Ceremony photographs */}
          <div className="cel-event-gallery multi-photo">
            {ceremony.images.map((img, index) => (
              <figure
                className="cel-event-photo"
                key={`${ceremony.id}-${index}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />

                <figcaption>
                  📷 {img.credit}{' '}
                  <a
                    href={img.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Ceremony information */}
          <div className="cel-event-details">

            <div className="cel-event-kicker">
              <span>{ceremony.icon}</span>
              <span>{ceremony.dayName} · {ceremony.date}</span>
            </div>

            <h2 className="cel-event-title">
              {ceremony.title}
            </h2>

            <p className="cel-event-hindi" lang="hi">
              {ceremony.titleHindi}
            </p>

            <div className="cel-event-meta">
              <span className="cel-meta-pill">
                📅 {ceremony.date}
              </span>

              <span className="cel-meta-pill">
                ◷ {ceremony.time}
              </span>
            </div>

            <p className="cel-event-description">
              {ceremony.description}
            </p>

            <ul className="cel-event-rituals">
              {ceremony.details.map((detail) => (
                <li key={detail}>
                  <span className="cel-event-dot">✦</span>
                  {detail}
                </li>
              ))}
            </ul>

            {isWedding && (
              <a
                className="cel-directions-link"
                href={WEDDING.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                📍 Get Directions to Venue ↗
              </a>
            )}
          </div>
        </motion.section>

        {/* Previous / Next navigation */}
        <div className="cel-page-nav">
          <button
            className="btn-outline"
            onClick={previousPage}
          >
            ← Previous
          </button>

          <div className="cel-page-count">
            <span>{currentIndex + 1}</span>
            / {CELEBRATIONS.length}
          </div>

          <button
            className="btn-royal"
            onClick={nextPage}
          >
            {isWedding ? 'Formal Invitation →' : 'Next Ceremony →'}
          </button>
        </div>

      </main>
    </div>
  );
};

export default WeddingCelebrations;
