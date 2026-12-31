import {
  ACADEMY,
  ADMISSION_ITEMS,
  ALL_FACULTY,
  FEATURED_TRACKS,
  LEARNING_FORMATS,
  PROGRAMMES,
  PUBLICATIONS,
  TOP_ACHIEVERS,
} from './academyData';

export const MEGA_MENU_CONFIG = {
  '#programmes': {
    eyebrow: 'Courses & Programmes',
    headline: 'Structured pathways for UPSC & TNPSC',
    columns: [
      {
        heading: 'Core Programmes',
        items: PROGRAMMES.slice(0, 4).map((p) => ({
          label: p.title,
          sub: p.meta,
          href: '#programmes',
          drawerType: 'programme',
          payload: p,
        })),
      },
      {
        heading: 'Optional Subjects (6)',
        items: [
          'Public Administration',
          'Tamil Literature',
          'Geography',
          'Political Science & IR (PSIR)',
          'Sociology',
          'Anthropology',
        ].map((subject) => ({
          label: subject,
          sub: 'Specialist Optional Coaching',
          href: '#programmes',
          drawerType: 'programme',
          payload: PROGRAMMES.find((p) => p.id === 'upsc-optional'),
        })),
      },
    ],
    spotlight: {
      variant: 'image',
      image: '/images/mosaic-classroom.jpg',
      eyebrow: 'Dual Mode',
      title: 'Online & Offline Cohorts',
      desc: 'Classroom classes in Anna Nagar paired with live online lessons and recorded revision.',
      ctaLabel: 'View All Courses',
      href: '#programmes',
    },
  },

  '#faculty': {
    eyebrow: 'Faculty & Mentors',
    headline: 'Seven experienced mentors across GS & optionals',
    columns: [
      {
        heading: 'Leadership & Core',
        items: ALL_FACULTY.slice(0, 4).map((f) => ({
          label: f.name,
          sub: f.role,
          href: '#faculty',
          action: 'faculty',
        })),
      },
      {
        heading: 'Optional Specialists',
        items: ALL_FACULTY.slice(4).map((f) => ({
          label: f.name,
          sub: `${f.role} · ${f.credentials.split(';')[0]}`,
          href: '#faculty',
          action: 'faculty',
        })),
      },
    ],
    spotlight: {
      variant: 'image',
      image: '/images/faculty-ethics.jpg',
      eyebrow: 'Lead Mentor',
      title: ACADEMY.founder.name,
      desc: `${ACADEMY.founder.title}; guided 500+ UPSC aspirants.`,
      ctaLabel: 'Meet All 7 Faculty',
      action: 'faculty',
    },
  },

  '#academy-life': {
    eyebrow: 'Learning Modes',
    headline: 'Six formats built for daily consistency',
    columns: [
      {
        heading: 'Instruction Delivery',
        items: LEARNING_FORMATS.slice(0, 3).map((fmt, i) => ({
          label: fmt,
          sub: ['Anna Nagar, Chennai', 'Interactive real-time classes', 'Flexible revision access'][i],
          href: '#academy-life',
        })),
      },
      {
        heading: 'Practice & Study Support',
        items: LEARNING_FORMATS.slice(3).map((fmt, i) => ({
          label: fmt,
          sub: ['Structured everyday drills', 'Continuous evaluation', 'Curated digital dossiers'][i],
          href: '#academy-life',
        })),
      },
    ],
    spotlight: {
      variant: 'image',
      image: '/images/academy-life-wide.jpg',
      eyebrow: 'Anna Nagar & Online',
      title: 'Dual Mode Flexibility',
      desc: 'Switch seamlessly between in-person classroom learning and live online sessions.',
      ctaLabel: 'Explore Learning Modes',
      href: '#academy-life',
    },
  },

  '#publications': {
    eyebrow: 'Curriculum & Skill Pillars',
    headline: 'Comprehensive Prelims, Mains & Optional coverage',
    columns: [
      {
        heading: 'Four Skill Pillars',
        items: PUBLICATIONS.map((pub) => ({
          label: pub.tag,
          sub: pub.title,
          href: '#publications',
          drawerType: 'publication',
          payload: pub,
        })),
      },
      {
        heading: 'Core Focus Areas',
        items: [
          { label: 'GS Papers I–IV & Essay', sub: 'Daily structured answer writing', href: '#publications' },
          { label: 'PYQ Discussions', sub: 'Previous year trend mastery', href: '#publications' },
          { label: 'Prelims Mock Tests', sub: 'Subject-wise & full-length tests', href: '#publications' },
          { label: 'Review & Feedback', sub: 'Performance & time management', href: '#publications' },
        ],
      },
    ],
    spotlight: {
      variant: 'image',
      image: '/images/pub-policy.jpg',
      eyebrow: 'Study Design',
      title: 'Skill-Building Approach',
      desc: 'Built around reading depth, answer structure, and exam temperament.',
      ctaLabel: 'View Curriculum',
      href: '#publications',
    },
  },

  '#testimonials': {
    eyebrow: `Top Achievers · ${ACADEMY.rating}`,
    headline: 'UPSC IAS & IFoS Roll of Honour',
    columns: [
      {
        heading: 'UPSC IAS (CSE)',
        items: TOP_ACHIEVERS.slice(0, 5).map((a) => ({
          label: a.name,
          sub: a.rank,
          numericSub: true,
          href: '#testimonials',
        })),
      },
      {
        heading: 'UPSC IAS & IFoS',
        items: TOP_ACHIEVERS.slice(5).map((a) => ({
          label: a.name,
          sub: `${a.exam} · ${a.rank}`,
          numericSub: true,
          href: '#testimonials',
        })),
      },
    ],
    spotlight: {
      variant: 'burgundy',
      stat: '500+',
      eyebrow: 'Mentorship Impact',
      title: 'Aspirants Mentored',
      desc: `Guided by ${ACADEMY.founder.name} and a senior faculty panel with 15+ years of experience.`,
      ctaLabel: 'View Roll of Honour',
      href: '#testimonials',
    },
  },

  '#events': {
    eyebrow: 'Admissions Process',
    headline: 'Five simple steps to begin your batch',
    columns: [
      {
        heading: 'Step-by-Step Guide',
        items: ADMISSION_ITEMS.slice(0, 5).map((step) => ({
          label: `${step.date} — ${step.title}`,
          sub: step.venue,
          href: '#events',
        })),
      },
      {
        heading: 'Hours & Fee Info',
        items: [
          { label: ACADEMY.hours.weekdays, sub: 'Campus operating hours', href: '#events' },
          { label: ACADEMY.hours.sunday, sub: 'Weekend operating hours', href: '#events' },
          { label: ACADEMY.helpline, sub: ACADEMY.phones.join(' · '), action: 'counselling' },
          { label: 'Fee Structure', sub: 'Varies by programme — contact us', action: 'scholarship' },
        ],
      },
    ],
    spotlight: {
      variant: 'beige',
      eyebrow: 'Admissions Desk',
      title: 'Free Counselling',
      desc: `${ACADEMY.phones[0]} · ${ACADEMY.phones[1]} · ${ACADEMY.email}`,
      ctaLabel: 'Book Counselling',
      action: 'counselling',
    },
  },

  '#news': {
    eyebrow: 'Specialised Tracks',
    headline: '2027 & 2028 UPSC cycles and TNPSC batches',
    columns: [
      {
        heading: 'UPSC Cycle Tracks',
        items: FEATURED_TRACKS.slice(0, 3).map((tr) => ({
          label: tr.title,
          sub: tr.tag,
          numericSub: true,
          href: '#news',
          drawerType: 'track',
          payload: tr,
        })),
      },
      {
        heading: 'State Services',
        items: [
          {
            label: FEATURED_TRACKS[3].title,
            sub: 'Dual Mode · Online & Offline',
            href: '#news',
            drawerType: 'track',
            payload: FEATURED_TRACKS[3],
          },
          {
            label: 'Schedule & Fee Enquiry',
            sub: 'Contact the academy for batch details',
            action: 'enrol',
          },
        ],
      },
    ],
    spotlight: {
      variant: 'image',
      image: '/images/faculty-economy.jpg',
      eyebrow: 'Upcoming Cycles',
      title: 'Six Dedicated Tracks',
      desc: 'Targeted preparation across UPSC Prelims, Mains, Foundation, and TNPSC.',
      ctaLabel: 'Request Schedule',
      action: 'enrol',
    },
  },

  '#manifesto': {
    eyebrow: `Est. ${ACADEMY.established} · ${ACADEMY.rating}`,
    headline: ACADEMY.fullTitle,
    columns: [
      {
        heading: 'Academy Overview',
        items: [
          { label: ACADEMY.tagline, sub: 'Founded by Sudhagaran Sir', href: '#manifesto' },
          { label: ACADEMY.founder.name, sub: ACADEMY.founder.title, action: 'faculty' },
          { label: ACADEMY.rating, sub: 'Dual Mode (Online & Offline)', href: '#testimonials' },
        ],
      },
      {
        heading: 'Visit & Contact',
        items: [
          { label: 'Anna Nagar Campus', sub: ACADEMY.address, href: '#manifesto' },
          { label: ACADEMY.phones[0], sub: ACADEMY.phones[1], action: 'counselling' },
          { label: ACADEMY.email, sub: ACADEMY.helpline, action: 'enrol' },
        ],
      },
    ],
    spotlight: {
      variant: 'logo',
      image: '/images/dcode-logo.png',
      eyebrow: 'Anna Nagar, Chennai',
      title: 'Begin With Us',
      desc: 'Structured mentorship for aspiring IAS, IFoS, and TNPSC officers.',
      ctaLabel: 'Enrol Now',
      action: 'enrol',
    },
  },
};
