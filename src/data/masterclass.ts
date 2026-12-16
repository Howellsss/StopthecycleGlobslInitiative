/** Public Speaking & Communication Masterclass, details as printed on the flyer. */
export const masterclass = {
  title: 'Public Speaking & Communication Masterclass',
  shortTitle: 'Public Speaking Masterclass',
  tagline: 'The Art and Act of Influence: turn your voice into power, presence and profit.',
  date: 'Saturday, 19 December 2026',
  shortDate: 'Sat 19 Dec',
  time: '10:00 AM',
  format: 'Physical (in person)',
  fee: '₦150,000',
  facilitator: 'Amb. Engr. Uche Juan Augustine',
  host: 'Juan Consulting',
  outcomes: [
    'Kill stage fright for good',
    'Sell with your words',
    'Monetise your voice, up to seven figures',
    'Command the room',
    'Become a global voice',
    'Take the lead',
    'Change your world',
  ],
  audience: [
    'Entrepreneurs',
    'Career professionals',
    'Leaders',
    'People building relationships and family life',
    'Business and sales people',
    'Institutions and sectors',
  ],
  bank: {
    accountNumber: '5610170742',
    bankName: 'Fidelity Bank',
    accountName: 'Juan Consulting',
  },
  whatsapp: {
    display: '0903 406 7143',
    number: '2349034067143',
  },
  flyer: '/images/posters/public-speaking-masterclass-2026.webp',
  flyerAlt:
    'Flyer: Public Speaking & Communication Masterclass with Amb. Engr. Uche Juan Augustine, 19 December 2026 at 10 AM. Investment fee ₦150,000, physical.',
  video: '/media/masterclass/public-speaking-promo.mp4',
  videoPoster: '/media/masterclass/poster-public-speaking-promo.webp',
  // The masterclass is treated as over at the end of its day (WAT).
  endsAt: '2026-12-19T23:59:00+01:00',
  path: '/masterclass',
};

export const masterclassWhatsAppUrl = `https://wa.me/${masterclass.whatsapp.number}?text=${encodeURIComponent(
  `Hello, I would like to register for the ${masterclass.title} on ${masterclass.date}. Here is my proof of payment:`
)}`;

/** True until the end of masterclass day, so its promotions retire themselves afterwards. */
export function isMasterclassUpcoming(now: Date = new Date()) {
  return now.getTime() < new Date(masterclass.endsAt).getTime();
}
