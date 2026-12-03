// ============================================================
// WEDDING CONFIGURATION — Single source of truth
// ============================================================

export const WEDDING = {
  bride: 'Manisha',
  groom: 'Shravan',
  date: '15 February 2027',
  dateISO: '2027-02-15',
  time: '10:00 AM',
  timeISO: '2027-02-15T10:00:00+05:30',
  venue: 'Kumaro Ka Vaas',
  village: 'Guda Prithviraj',
  district: 'Pali',
  state: 'Rajasthan',
  pin: '306603',
  country: 'India',
  fullAddress: 'Kumaro Ka Vaas, Guda Prithviraj, District Pali, Rajasthan 306603, India',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kumaro+Ka+Vaas%2C+Guda+Prithviraj%2C+District+Pali%2C+Rajasthan+306603%2C+India',
  timezone: 'Asia/Kolkata',
  day: 'Monday',
};

export interface CelebrationImage {
  src: string;
  alt: string;
  credit: string;
  source: string;
}

export interface Celebration {
  id: string;
  title: string;
  titleHindi: string;
  date: string;
  dateShort: string;
  dayName: string;
  time: string;
  description: string;
  color: string;
  accentColor: string;
  bgGradient: string;
  icon: string;
  images: CelebrationImage[];
  details: string[];
  isMain?: boolean;
}

export const CELEBRATIONS: Celebration[] = [
  {
    id: 'haldi',
    title: 'Haldi Ceremony',
    titleHindi: 'हल्दी समारोह',
    date: '13 February 2027',
    dateShort: '13 Feb',
    dayName: 'Saturday',
    time: 'Morning',
    description: 'A day filled with sunshine, laughter, flowers, and the beautiful colours of love.',
    color: '#FFF9C4',
    accentColor: '#F4B400',
    bgGradient: 'linear-gradient(135deg, #FFFDE7 0%, #FFF9C4 25%, #FFDDE1 60%, #FFB3C1 100%)',
    icon: '🌼',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian wedding Haldi ceremony with yellow turmeric and flowers',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80&auto=format&fit=crop',
        alt: 'Vibrant Indian wedding celebration with marigold flowers',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1587127618498-05e4b45cf0f8?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian bride hands with haldi and flower decoration',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
    ],
    details: ['Family gathering & blessings', 'Traditional haldi ritual', 'Floral decorations & music'],
  },
  {
    id: 'sangeet',
    title: 'Sangeet Night',
    titleHindi: 'संगीत समारोह',
    date: '14 February 2027',
    dateShort: '14 Feb',
    dayName: 'Sunday',
    time: '9:00 PM IST',
    description: 'An evening of music, dance, laughter, and unforgettable celebrations.',
    color: '#E8D5FF',
    accentColor: '#7C3AED',
    bgGradient: 'linear-gradient(135deg, #1A0A2E 0%, #2D1B69 35%, #4A1942 65%, #7B2D6B 100%)',
    icon: '🎶',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1607462109225-6b64ae2dd3cb?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian Sangeet night with beautiful stage and fairy lights',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian wedding dance performance on stage',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=80&auto=format&fit=crop',
        alt: 'Celebration with beautiful lights and decorations',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
    ],
    details: ['Musical performances', 'Dance celebrations', 'Evening festivities & dinner'],
  },
  {
    id: 'wedding',
    title: 'Wedding Ceremony',
    titleHindi: 'विवाह समारोह',
    date: '15 February 2027',
    dateShort: '15 Feb',
    dayName: 'Monday',
    time: '10:00 AM IST',
    description: 'The day two hearts begin their forever.',
    color: '#FFE0E8',
    accentColor: '#BE123C',
    bgGradient: 'linear-gradient(135deg, #FFF5F5 0%, #FFE4E1 30%, #FFF0E8 65%, #FFFCF0 100%)',
    icon: '💍',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=700&q=80&auto=format&fit=crop',
        alt: 'Beautiful Indian wedding mandap with floral decorations',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian wedding ceremony rituals',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
      {
        src: 'https://images.unsplash.com/photo-1573461164284-82be3b3b0d26?w=700&q=80&auto=format&fit=crop',
        alt: 'Indian bride in beautiful bridal attire',
        credit: 'Unsplash',
        source: 'https://unsplash.com',
      },
    ],
    details: [
      'Kumaro Ka Vaas',
      'Guda Prithviraj',
      'District Pali, Rajasthan 306603',
    ],
    isMain: true,
  },
];

export const COLORS = {
  blush: '#F5C0C8',
  powderPink: '#FDDDE6',
  peach: '#FFCBA4',
  champagne: '#E8D5A3',
  champagneGold: '#C9A84C',
  ivory: '#FFFCF0',
  cream: '#FFF8F0',
  warmCream: '#FAEBD7',
  sage: '#B5C4B1',
  lavender: '#D4B8E0',
  sandstone: '#E8CEAB',
  roseGold: '#E8A598',
  textDark: '#3A2420',
  textMedium: '#6B4F4F',
  gold: '#C9A84C',
};
