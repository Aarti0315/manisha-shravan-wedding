import React from 'react';

/**
 * CoupleIllustration — Reusable SVG couple for all pages.
 * Bride: red/maroon lehenga, gold jewellery, dupatta
 * Groom: ivory/cream sherwani, maroon safa
 */

interface CoupleProps {
  className?: string;
  size?: number; // base width in px
  variant?: 'standing' | 'seated'; // future-proofing
}

export const BrideIllustration: React.FC<{ size?: number; className?: string }> = ({
  size = 120,
  className = '',
}) => (
  <svg
    viewBox="0 0 120 220"
    width={size}
    height={(size * 220) / 120}
    className={className}
    aria-label="Bride illustration"
    role="img"
  >
    {/* Hair */}
    <ellipse cx="60" cy="34" rx="20" ry="22" fill="#2B1510" />
    <path d="M42 34 Q38 60 40 80" stroke="#2B1510" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M78 34 Q82 60 80 80" stroke="#2B1510" strokeWidth="4" fill="none" strokeLinecap="round"/>
    {/* Bun / braid ornament */}
    <ellipse cx="60" cy="16" rx="8" ry="6" fill="#2B1510" />
    <circle cx="60" cy="12" r="4" fill="#C59A52" />
    <circle cx="60" cy="12" r="2" fill="#E8C17A" />
    {/* Face */}
    <ellipse cx="60" cy="45" rx="17" ry="19" fill="#D4956A" />
    {/* Bindi */}
    <circle cx="60" cy="34" r="3" fill="#C82037" />
    {/* Eyes */}
    <ellipse cx="53" cy="43" rx="4" ry="2.5" fill="#2B1510" />
    <ellipse cx="67" cy="43" rx="4" ry="2.5" fill="#2B1510" />
    <circle cx="54" cy="42.5" r="1" fill="#fff" opacity="0.6" />
    <circle cx="68" cy="42.5" r="1" fill="#fff" opacity="0.6" />
    {/* Eyebrows */}
    <path d="M49 39 Q53 37 57 39" stroke="#2B1510" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    <path d="M63 39 Q67 37 71 39" stroke="#2B1510" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    {/* Nose */}
    <ellipse cx="60" cy="50" rx="2" ry="1.5" fill="#C07A50" />
    {/* Lips */}
    <path d="M54 56 Q60 60 66 56" fill="#C82037" />
    <path d="M54 56 Q60 54 66 56" fill="#A01828" />
    {/* Earrings */}
    <circle cx="43" cy="47" r="3" fill="#C59A52" />
    <line x1="43" y1="50" x2="43" y2="58" stroke="#C59A52" strokeWidth="1.5"/>
    <circle cx="43" cy="59" r="2.5" fill="#C59A52" />
    <circle cx="77" cy="47" r="3" fill="#C59A52" />
    <line x1="77" y1="50" x2="77" y2="58" stroke="#C59A52" strokeWidth="1.5"/>
    <circle cx="77" cy="59" r="2.5" fill="#C59A52" />
    {/* Necklace */}
    <path d="M46 68 Q60 76 74 68" stroke="#C59A52" strokeWidth="2" fill="none"/>
    <circle cx="60" cy="76" r="4" fill="#C59A52" />
    <circle cx="60" cy="76" r="2" fill="#E8C17A" />
    {/* Dupatta / veil */}
    <path d="M43 50 Q28 90 30 150 Q32 170 40 180" stroke="rgba(192,32,55,0.5)" strokeWidth="14" fill="none" strokeLinecap="round"/>
    <path d="M43 50 Q28 90 30 150 Q32 170 40 180" stroke="rgba(197,154,82,0.4)" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="4,6"/>
    {/* Blouse / body */}
    <path d="M43 68 L38 100 L82 100 L77 68 Z" fill="#8B1A2F" />
    <path d="M43 68 L38 100" stroke="#C59A52" strokeWidth="1.5" fill="none"/>
    <path d="M77 68 L82 100" stroke="#C59A52" strokeWidth="1.5" fill="none"/>
    {/* Lehenga skirt */}
    <path d="M38 100 L25 215 L95 215 L82 100 Z" fill="#C82037" />
    {/* Lehenga border */}
    <path d="M25 215 L95 215" stroke="#C59A52" strokeWidth="4"/>
    {/* Lehenga embroidery lines */}
    <path d="M32 130 Q60 120 88 130" stroke="rgba(197,154,82,0.5)" strokeWidth="1" fill="none"/>
    <path d="M30 150 Q60 140 90 150" stroke="rgba(197,154,82,0.5)" strokeWidth="1" fill="none"/>
    <path d="M28 170 Q60 160 92 170" stroke="rgba(197,154,82,0.5)" strokeWidth="1" fill="none"/>
    <path d="M27 190 Q60 180 93 190" stroke="rgba(197,154,82,0.4)" strokeWidth="1" fill="none"/>
    {/* Embroidery dots */}
    {[35,50,65,80].map((x, i) => (
      <circle key={i} cx={x} cy={128} r="2" fill="rgba(197,154,82,0.6)"/>
    ))}
    {[33,48,63,78,93].map((x, i) => (
      <circle key={i} cx={x} cy={148} r="1.5" fill="rgba(197,154,82,0.5)"/>
    ))}
    {/* Bangles on arms */}
    <line x1="38" y1="68" x2="30" y2="110" stroke="#8B1A2F" strokeWidth="10" strokeLinecap="round"/>
    <line x1="82" y1="68" x2="90" y2="110" stroke="#8B1A2F" strokeWidth="10" strokeLinecap="round"/>
    {[75, 82, 89, 96, 103].map((y, i) => (
      <circle key={i} cx={30 + (y - 75) * 0.3} cy={y} r="4" fill="none" stroke="#C59A52" strokeWidth="1.5"/>
    ))}
    {[75, 82, 89, 96, 103].map((y, i) => (
      <circle key={i} cx={90 - (y - 75) * 0.3} cy={y} r="4" fill="none" stroke="#C59A52" strokeWidth="1.5"/>
    ))}
    {/* Mehndi hint on hand */}
    <path d="M26 108 Q28 115 30 112" stroke="rgba(100,30,10,0.4)" strokeWidth="1" fill="none"/>
  </svg>
);

export const GroomIllustration: React.FC<{ size?: number; className?: string }> = ({
  size = 110,
  className = '',
}) => (
  <svg
    viewBox="0 0 110 220"
    width={size}
    height={(size * 220) / 110}
    className={className}
    aria-label="Groom illustration"
    role="img"
  >
    {/* Safa (turban) */}
    <path d="M25 30 Q30 10 55 8 Q80 6 85 30 Q82 42 55 44 Q28 42 25 30Z" fill="#782B3D" />
    {/* Turban folds */}
    <path d="M28 30 Q55 25 82 30" stroke="rgba(197,154,82,0.4)" strokeWidth="1.5" fill="none"/>
    <path d="M27 36 Q55 31 83 36" stroke="rgba(197,154,82,0.3)" strokeWidth="1" fill="none"/>
    {/* Turban ornament - kalgi */}
    <line x1="78" y1="12" x2="90" y2="-2" stroke="#C59A52" strokeWidth="2" strokeLinecap="round"/>
    <ellipse cx="90" cy="-3" rx="4" ry="6" fill="none" stroke="#C59A52" strokeWidth="1.5" transform="rotate(-20 90 -3)"/>
    <circle cx="78" cy="12" r="4" fill="#C59A52"/>
    <circle cx="78" cy="12" r="2" fill="#E8C17A"/>
    {/* Face */}
    <ellipse cx="55" cy="54" rx="18" ry="20" fill="#C8835A" />
    {/* Eyes */}
    <ellipse cx="47" cy="51" rx="4" ry="2.5" fill="#2B1510" />
    <ellipse cx="63" cy="51" rx="4" ry="2.5" fill="#2B1510" />
    <circle cx="48" cy="50.5" r="1" fill="#fff" opacity="0.6" />
    <circle cx="64" cy="50.5" r="1" fill="#fff" opacity="0.6" />
    {/* Eyebrows */}
    <path d="M43 46 Q47 44 51 46" stroke="#2B1510" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M59 46 Q63 44 67 46" stroke="#2B1510" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Nose */}
    <ellipse cx="55" cy="57" rx="2.5" ry="2" fill="#B07040" />
    {/* Lips & smile */}
    <path d="M49 63 Q55 68 61 63" fill="#A05030" />
    <path d="M49 63 Q55 61 61 63" fill="#8B3020" />
    {/* Slight smile crinkle */}
    <path d="M48 65 Q47 68 48 70" stroke="#A05030" strokeWidth="1" fill="none" strokeLinecap="round"/>
    <path d="M62 65 Q63 68 62 70" stroke="#A05030" strokeWidth="1" fill="none" strokeLinecap="round"/>
    {/* Ear ornament */}
    <circle cx="37" cy="54" r="3" fill="#C59A52" />
    <circle cx="73" cy="54" r="3" fill="#C59A52" />
    {/* Sherwani collar */}
    <path d="M37 72 L55 80 L73 72 L70 68 L55 72 L40 68 Z" fill="#F5E8C8" />
    {/* Sherwani body */}
    <path d="M37 72 L28 160 L82 160 L73 72 Z" fill="#F0E0C0" />
    {/* Sherwani button line */}
    <line x1="55" y1="78" x2="55" y2="158" stroke="rgba(197,154,82,0.5)" strokeWidth="1" strokeDasharray="3,4"/>
    {[90, 105, 120, 135, 150].map((y, i) => (
      <circle key={i} cx="55" cy={y} r="2.5" fill="#C59A52"/>
    ))}
    {/* Sherwani border / embroidery */}
    <path d="M28 158 L82 158" stroke="#C59A52" strokeWidth="2.5"/>
    <path d="M30 148 Q55 142 80 148" stroke="rgba(197,154,82,0.4)" strokeWidth="1" fill="none"/>
    {/* Collar embroidery */}
    <path d="M37 72 Q55 76 73 72" stroke="#C59A52" strokeWidth="1.5" fill="none"/>
    {/* Sherwani sleeves */}
    <path d="M37 72 L22 140 L32 142 L40 90" fill="#F0E0C0" stroke="rgba(197,154,82,0.3)" strokeWidth="1"/>
    <path d="M73 72 L88 140 L78 142 L70 90" fill="#F0E0C0" stroke="rgba(197,154,82,0.3)" strokeWidth="1"/>
    {/* Cuff border */}
    <path d="M22 140 L32 142" stroke="#C59A52" strokeWidth="2"/>
    <path d="M78 142 L88 140" stroke="#C59A52" strokeWidth="2"/>
    {/* Dhoti / churidar pants */}
    <path d="M28 160 L18 215 L48 215 L55 165 L62 215 L92 215 L82 160 Z" fill="#E8D5B0" />
    {/* Shoes hint */}
    <ellipse cx="33" cy="215" rx="14" ry="4" fill="#2B1510" />
    <ellipse cx="77" cy="215" rx="14" ry="4" fill="#2B1510" />
  </svg>
);

const CoupleIllustration: React.FC<CoupleProps> = ({ className = '', size = 120 }) => (
  <div
    className={`couple-illustration ${className}`}
    style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}
    aria-label="Bride and groom illustration"
  >
    <BrideIllustration size={size} />
    <GroomIllustration size={size * 0.9} />
  </div>
);

export default CoupleIllustration;
