import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import Navigation from '../components/Navigation';
import { WEDDING } from '../config/wedding';
import '../styles/FormalInvitation.css';

// Corner floral SVG
const FloralCorner: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 80 80" fill="none" className={`floral-corner-svg ${className || ''}`}>
    <path d="M5,5 Q5,40 40,40" stroke="#C59A52" strokeWidth="1.5" fill="none" opacity="0.6"/>
    <path d="M5,5 Q40,5 40,40" stroke="#C59A52" strokeWidth="1.5" fill="none" opacity="0.4"/>
    <circle cx="5" cy="5" r="4" fill="#C59A52" opacity="0.7"/>
    <circle cx="40" cy="40" r="3" fill="#C59A52" opacity="0.5"/>
    <circle cx="22" cy="12" r="2.5" fill="#C59A52" opacity="0.5"/>
    <circle cx="12" cy="22" r="2.5" fill="#C59A52" opacity="0.5"/>
    <circle cx="30" cy="22" r="1.5" fill="#C59A52" opacity="0.4"/>
    <circle cx="22" cy="30" r="1.5" fill="#C59A52" opacity="0.4"/>
    {/* Petal */}
    <path d="M5,5 Q14,8 12,18 Q8,14 5,5Z" fill="#C59A52" opacity="0.25"/>
    <path d="M5,5 Q8,14 18,12 Q14,8 5,5Z" fill="#C59A52" opacity="0.25"/>
  </svg>
);

const FormalInvitation: React.FC = () => {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    const btn = document.getElementById('download-pdf-btn');
    if (btn) btn.textContent = 'Preparing PDF…';

    try {
      // Dynamic import jsPDF
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;

      const card = cardRef.current;
      if (!card) return;

      const canvas = await html2canvas(card, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFF7E9',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      // Fit to page
      const finalWidth = pdfWidth - 10;
      const finalHeight = (imgHeight / imgWidth) * finalWidth;
      const yOffset = (pdfHeight - finalHeight) / 2;

      pdf.addImage(imgData, 'PNG', 5, Math.max(5, yOffset), finalWidth, finalHeight);
      pdf.save(`Aarti-Prakash-Wedding-Invitation.pdf`);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('PDF download failed. Please try using your browser\'s print function (Ctrl+P / Cmd+P).');
    } finally {
      const btn = document.getElementById('download-pdf-btn');
      if (btn) btn.textContent = 'Download Invitation';
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <div className="invitation-wrapper page-wrapper">
      <Navigation />
      <div className="invitation-bg" />

      <div className="invitation-page-content">
        <motion.h1
          className="invitation-page-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Formal Wedding Invitation
        </motion.h1>

        {/* The Invitation Card */}
        <motion.div
          ref={cardRef}
          className="invitation-card"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Corner decorations */}
          <FloralCorner className="fc-tl" />
          <FloralCorner className="fc-tr" />
          <FloralCorner className="fc-bl" />
          <FloralCorner className="fc-br" />

          {/* Outer border */}
          <div className="inv-border-outer" />
          <div className="inv-border-inner" />

          {/* Ganesh */}
          <motion.div variants={itemVariants} className="inv-ganesh">
            <p className="inv-ganesh-text" lang="hi">॥ श्री गणेशाय नमः ॥</p>
            {/* Om symbol */}
            <div className="inv-om" aria-hidden="true">
              <svg viewBox="0 0 60 60" fill="none" width="40" height="40">
                <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle"
                  fontFamily="serif" fontSize="36" fill="#C59A52">ॐ</text>
              </svg>
            </div>
          </motion.div>

          {/* Top ornamental line */}
          <motion.div variants={itemVariants} className="inv-ornament-row" aria-hidden="true">
            <div className="inv-orn-line" />
            <svg viewBox="0 0 40 20" fill="#C59A52" width="40" height="20">
              <path d="M20 2 L22 8 L28 8 L23 12 L25 18 L20 14 L15 18 L17 12 L12 8 L18 8 Z" opacity="0.7"/>
            </svg>
            <div className="inv-orn-line" />
          </motion.div>

          {/* Blessing */}
          <motion.p variants={itemVariants} className="inv-blessing-en">
            With the blessings of our elders and the love of our families,
            we cordially invite you to celebrate the wedding of
          </motion.p>

          <motion.p variants={itemVariants} className="inv-blessing-hi" lang="hi">
            हमारे बड़ों के आशीर्वाद और परिवार के प्यार के साथ, हम आपको
            हमारे विवाह समारोह में सादर आमंत्रित करते हैं
          </motion.p>

          {/* Couple Names */}
          <motion.div variants={itemVariants} className="inv-names-block">
            <h2 className="inv-couple-names">
              {WEDDING.bride}
              <span className="inv-ampersand"> &amp; </span>
              {WEDDING.groom}
            </h2>
            <p className="inv-names-hindi" lang="hi">आरती एवं प्रकाश</p>
          </motion.div>

          {/* Floral separator */}
          <motion.div variants={itemVariants} className="inv-floral-sep" aria-hidden="true">
            <svg viewBox="0 0 200 30" fill="none" width="200" height="30">
              <path d="M0,15 Q50,5 100,15 Q150,25 200,15" stroke="#C59A52" strokeWidth="1" fill="none" opacity="0.5"/>
              <path d="M0,15 Q50,25 100,15 Q150,5 200,15" stroke="#C59A52" strokeWidth="1" fill="none" opacity="0.3"/>
              {[40,100,160].map((x, i) => (
                <circle key={i} cx={x} cy={15} r="3" fill="#C59A52" opacity="0.6"/>
              ))}
            </svg>
          </motion.div>

          {/* Date and Time */}
          <motion.div variants={itemVariants} className="inv-datetime-block">
            <p className="inv-date-label" lang="hi">विवाह तिथि</p>
            <p className="inv-date">{WEDDING.date}</p>
            <p className="inv-day">{WEDDING.day}</p>
            <p className="inv-time-label">At</p>
            <p className="inv-time">{WEDDING.time}</p>
            <p className="inv-time-note">Indian Standard Time (IST)</p>
          </motion.div>

          {/* Venue */}
          <motion.div variants={itemVariants} className="inv-venue-block">
            <p className="inv-venue-label" lang="hi">विवाह स्थल</p>
            <p className="inv-venue-name">{WEDDING.venue}</p>
            <p className="inv-venue-addr">
              {WEDDING.village}, District {WEDDING.district},<br />
              {WEDDING.state} – {WEDDING.pin}
            </p>
          </motion.div>

          {/* Floral separator 2 */}
          <motion.div variants={itemVariants} className="inv-floral-sep" aria-hidden="true">
            <svg viewBox="0 0 200 30" fill="none" width="200" height="30">
              <path d="M0,15 Q50,5 100,15 Q150,25 200,15" stroke="#C59A52" strokeWidth="1" fill="none" opacity="0.5"/>
              {[40,100,160].map((x, i) => (
                <circle key={i} cx={x} cy={15} r="2.5" fill="#C59A52" opacity="0.5"/>
              ))}
            </svg>
          </motion.div>

          {/* Closing */}
          <motion.p variants={itemVariants} className="inv-closing-en">
            Your gracious presence and blessings will make our celebration truly memorable.
          </motion.p>

          <motion.p variants={itemVariants} className="inv-closing-hi" lang="hi">
            आपकी उपस्थिति और आशीर्वाद हमारे उत्सव को और भी यादगार बना देगी।
          </motion.p>

          {/* Bottom ornament */}
          <motion.div variants={itemVariants} className="inv-ornament-row bottom" aria-hidden="true">
            <div className="inv-orn-line" />
            <svg viewBox="0 0 50 20" fill="#C59A52" width="50" height="20">
              <path d="M25 3 Q30 10 25 17 Q20 10 25 3Z" opacity="0.5"/>
              <path d="M15 3 Q20 10 15 17 Q10 10 15 3Z" opacity="0.4"/>
              <path d="M35 3 Q40 10 35 17 Q30 10 35 3Z" opacity="0.4"/>
            </svg>
            <div className="inv-orn-line" />
          </motion.div>

          {/* Signature */}
          <motion.div variants={itemVariants} className="inv-signature">
            <p className="inv-sig-text">With love,</p>
            <p className="inv-sig-names">{WEDDING.bride} &amp; {WEDDING.groom}</p>
            <p className="inv-sig-hindi" lang="hi">आरती एवं प्रकाश</p>
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="invitation-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <button
            id="download-pdf-btn"
            className="btn-royal"
            onClick={handleDownloadPDF}
            aria-label="Download invitation as PDF"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            <span>Download Invitation</span>
          </button>
          <button
  className="btn-royal"
  onClick={() => navigate('/personal-invitation')}
>
  <span>Continue to Next Page →</span>
</button>
        </motion.div>
      </div>
    </div>
  );
};

export default FormalInvitation;
