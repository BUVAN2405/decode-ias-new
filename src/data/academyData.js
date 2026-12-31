export const ACADEMY = {
  name: "D'code",
  subname: 'IAS Academy',
  fullTitle: "D'code IAS Academy",
  tagline:
    'UPSC & TNPSC Skill-Building Academy · Dual Mode (Online & Offline) · Est. 2026 · Anna Nagar, Chennai.',
  established: 2026,
  rating: '4.9 (64+ Reviews)',
  address: 'Block Z, 5th Avenue, Z Block, Anna Nagar, Chennai, Tamil Nadu - 600040',
  locationShort: 'Anna Nagar, Chennai - 600040',
  phones: ['+91 96000 60393', '+91 96000 60349'],
  helpline: 'Counseling Helpline: 24/7 Active',
  email: 'info@decodeias.com',
  hours: {
    weekdays: 'Mon–Sat: 9:00 AM - 7:00 PM',
    sunday: 'Sun: 10:00 AM - 4:00 PM',
  },
  founder: {
    name: 'Sudhagaran Sir',
    title: 'Former Mission Director, Naan Mudhalvan',
  },
  feeNote:
    'Not publicly listed; varies by program (contact the academy for details).',
};

export const NAV_LINKS = [
  { label: 'Programmes', href: '#programmes' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Modes', href: '#academy-life' },
  { label: 'Curriculum', href: '#publications' },
  { label: 'Achievers', href: '#testimonials' },
  { label: 'Admissions', href: '#events' },
  { label: 'Tracks', href: '#news' },
  { label: 'About', href: '#manifesto' },
];

export const MOSAIC_CARDS = [
  {
    id: 'classroom',
    label: 'Classroom Classes',
    caption: 'Interactive in-person sessions at Block Z, 5th Avenue, Anna Nagar, Chennai.',
    image: '/images/mosaic-classroom.jpg',
    slot: 'row-1-left',
  },
  {
    id: 'online',
    label: 'Live & Recorded',
    caption: 'Dual-mode live online lessons paired with structured recorded classes for flexible revision.',
    image: '/images/mosaic-campus.jpg',
    slot: 'row-1-right',
  },
  {
    id: 'achievers',
    label: 'Top Achievers',
    caption: 'Mentoring successful candidates across UPSC IAS (CSE) and UPSC IFoS ranks.',
    image: '/images/mosaic-achievers.jpg',
    slot: 'row-2-left',
  },
  {
    id: 'materials',
    label: 'Digital Materials',
    caption: 'Daily practice questions, weekly tests, and curated digital study materials.',
    image: '/images/mosaic-library.jpg',
    slot: 'row-2-right',
  },
];

export const PROGRAMME_TABS = [
  { id: 'all', label: 'All' },
  { id: 'upsc', label: 'UPSC' },
  { id: 'optional', label: 'Optional' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'tnpsc', label: 'TNPSC' },
];

export const PROGRAMMES = [
  {
    id: 'upsc-foundation',
    category: 'upsc',
    tag: '/UPSC',
    title: 'UPSC Foundation Course for Beginners',
    meta: 'Dual Mode · Online & Offline',
    summary:
      'A structured foundation programme building core command across Prelims and Mains fundamentals for first-time UPSC aspirants.',
    highlights: [
      'Indian History & Culture',
      'Indian Polity',
      'Indian Economy',
      'Indian Geography',
      'Environment & Ecology',
      'General Science',
      'Current Affairs',
      'Prelims & Mains Basics',
    ],
  },
  {
    id: 'upsc-mains-writing',
    category: 'upsc',
    tag: '/UPSC',
    title: 'UPSC Mains Answer Writing Practice',
    meta: 'Daily Writing · PYQ Review',
    summary:
      'Focused daily answer writing practice with PYQ discussions, structured review, and mentor feedback across all General Studies papers and Essay.',
    highlights: [
      'GS Paper I',
      'GS Paper II',
      'GS Paper III',
      'GS Paper IV',
      'Essay Writing',
      'Daily Answer Writing',
      'PYQ Discussions',
      'Review & Feedback',
    ],
  },
  {
    id: 'upsc-optional',
    category: 'optional',
    tag: '/Optional',
    title: 'UPSC Optional Subject Coaching',
    meta: '6 Specialist Subjects',
    summary:
      'Dedicated optional subject coaching led by experienced faculty across six high-scoring humanities and literature disciplines.',
    highlights: [
      'Public Administration',
      'Tamil Literature',
      'Geography',
      'Political Science & IR (PSIR)',
      'Sociology',
      'Anthropology',
    ],
  },
  {
    id: 'upsc-test-series',
    category: 'upsc',
    tag: '/UPSC',
    title: 'UPSC Test Series and Mock Exams',
    meta: 'Prelims & Mains Simulations',
    summary:
      'Rigorous testing designed to sharpen exam temperament, time management, and analytical accuracy through continuous performance review.',
    highlights: [
      'Prelims Mock Tests',
      'Subject-Wise Tests',
      'Mains Answer Writing',
      'Previous Year Questions',
      'Time Management',
      'Performance Review',
    ],
  },
  {
    id: 'mains-momentum-2027',
    category: 'tracks',
    tag: '/Tracks',
    title: 'Mains Momentum 2027',
    meta: '2027 Cycle · Dual Mode',
    summary:
      'Dedicated Mains-focused preparation track for the 2027 Civil Services examination cycle. Contact the academy for batch schedule and fee details.',
    highlights: [
      'Classroom & live online delivery',
      'Daily practice questions & weekly tests',
      'Structured review & mentor feedback',
    ],
  },
  {
    id: 'conquer-27',
    category: 'tracks',
    tag: '/Tracks',
    title: "Conquer '27 (Prelims Conquer 2027)",
    meta: 'Prelims 2027 · Dual Mode',
    summary:
      'Targeted Prelims preparation track for 2027 aspirants combining daily practice, previous year question discussions, and mock tests.',
    highlights: [
      'Prelims Mock Tests & subject-wise drills',
      'Digital study materials & recorded revision',
      'Time management & performance review',
    ],
  },
  {
    id: 'pcm-upsc-2028',
    category: 'tracks',
    tag: '/Tracks',
    title: 'PCM UPSC Batch 2028',
    meta: '2028 Cycle · Dual Mode',
    summary:
      'Integrated Prelims-cum-Mains pathway tailored for aspirants preparing early for the 2028 UPSC Civil Services examination.',
    highlights: [
      'Foundation through Prelims & Mains basics',
      'Dual Mode (Online & Offline) classes',
      'Ongoing progress tracking with mentors',
    ],
  },
  {
    id: 'tnpsc-group-124',
    category: 'tnpsc',
    tag: '/TNPSC',
    title: 'TNPSC Group 1, 2 & 4',
    meta: 'State Services · Dual Mode',
    summary:
      'Skill-building preparation for Tamil Nadu Public Service Commission Group 1, Group 2, and Group 4 examinations.',
    highlights: [
      'Classroom, live online & recorded classes',
      'Daily practice questions & weekly tests',
      'Digital study materials & counselling support',
    ],
  },
];

export const ALL_FACULTY = [
  {
    name: 'Sudhagaran Sir',
    role: 'Lead Mentor & Founder',
    credentials: 'Former Mission Director, Naan Mudhalvan; guided 500+ UPSC aspirants.',
  },
  {
    name: 'Ashok G',
    role: 'Academy Head & Public Administration',
    credentials: '8+ yrs experience; 6,000+ aspirants taught; 275+ marks twice.',
  },
  {
    name: 'Mohammed Nasheer',
    role: 'PSIR Optional',
    credentials: '15 yrs experience (since 2011); guided students to 280+ in PSIR.',
  },
  {
    name: 'Rahman Basha',
    role: 'Admin Head, Indian History & Art/Culture',
    credentials: 'Oversees academic support and teaches History & Art/Culture.',
  },
  {
    name: 'Mr. Reyaz',
    role: 'Tamil Literature Optional',
    credentials: '12 yrs experience; scored 260 marks in UPSC Tamil Literature Optional.',
  },
  {
    name: 'Bravin Kumar',
    role: 'Geography Optional',
    credentials: '11+ yrs experience; 4,500+ students taught; 6 UPSC Mains & 3 Interviews.',
  },
  {
    name: 'Dr. D. Pushpa Arthi',
    role: 'Anthropology Optional',
    credentials: '5+ yrs experience; B.D.S.; scored 260+ marks in UPSC Anthropology Optional.',
  },
];

export const FACULTY_DEPARTMENTS = [
  {
    id: 'leadership-history',
    badge: 'Leadership & GS',
    title: 'Founder Mentorship & General Studies Core',
    lead: 'Sudhagaran Sir',
    role: 'Lead Mentor & Founder · Former Mission Director, Naan Mudhalvan',
    description:
      'Guided 500+ UPSC aspirants. Joined by Rahman Basha (Admin Head, Indian History & Art/Culture), who oversees academic support and teaches History & Art/Culture.',
    image: '/images/faculty-polity.jpg',
    align: 'media-left',
  },
  {
    id: 'pubad-psir',
    badge: 'Pub Ad & PSIR',
    title: 'Public Administration & Political Science Faculty',
    lead: 'Ashok G · Mohammed Nasheer',
    role: 'Academy Head & PSIR Optional Specialists',
    description:
      'Ashok G (8+ yrs experience; 6,000+ aspirants taught; 275+ marks twice in Public Administration) alongside Mohammed Nasheer (15 yrs experience since 2011; guided students to 280+ in PSIR).',
    image: '/images/faculty-economy.jpg',
    align: 'media-right',
  },
  {
    id: 'optionals-panel',
    badge: 'Specialist Optionals',
    title: 'Tamil Literature, Geography & Anthropology',
    lead: 'Mr. Reyaz · Bravin Kumar · Dr. D. Pushpa Arthi',
    role: 'Senior Optional Subject Faculty Panel',
    description:
      'Mr. Reyaz (12 yrs exp; 260 marks in Tamil Lit), Bravin Kumar (11+ yrs; 4,500+ students; 6 UPSC Mains & 3 Interviews in Geography), and Dr. D. Pushpa Arthi (5+ yrs; B.D.S.; 260+ marks in Anthropology).',
    image: '/images/faculty-ethics.jpg',
    align: 'media-left',
  },
];

export const STATS = [
  {
    id: 'aspirants',
    target: 500,
    suffix: '+',
    label: 'Aspirants Mentored',
    description: 'Guided under Sudhagaran Sir, Former Mission Director, Naan Mudhalvan.',
  },
  {
    id: 'experience',
    target: 15,
    suffix: '+',
    label: 'Years Faculty Experience',
    description: 'Senior faculty across General Studies and six UPSC optional subjects.',
  },
  {
    id: 'tracks',
    target: 6,
    suffix: '',
    label: 'Dedicated Tracks',
    description: 'Dual Mode (Online & Offline) · Rated 4.9 (64+ Reviews) in Anna Nagar, Chennai.',
  },
];

export const LEARNING_FORMATS = [
  'Classroom classes',
  'Live online lessons',
  'Recorded classes',
  'Daily practice questions',
  'Weekly tests',
  'Digital study materials',
];

export const PUBLICATIONS = [
  {
    id: 'gs-foundation-pillar',
    tag: 'Foundation Curriculum',
    title: 'Indian History, Polity, Economy, Geography & Environment',
    meta: 'UPSC Foundation Course for Beginners',
    image: '/images/pub-policy.jpg',
    excerpt:
      'Core syllabus modules spanning Indian History & Culture, Indian Polity, Indian Economy, Indian Geography, Environment & Ecology, General Science, Current Affairs, and Prelims & Mains Basics.',
    bullets: [
      'Indian History & Culture',
      'Indian Polity & Indian Economy',
      'Indian Geography, Environment & Ecology',
      'General Science, Current Affairs & Prelims/Mains Basics',
    ],
  },
  {
    id: 'mains-answer-pillar',
    tag: 'Mains Skill-Building',
    title: 'GS Papers I–IV, Essay & Daily Answer Writing Review',
    meta: 'UPSC Mains Answer Writing Practice',
    image: '/images/pub-environment.jpg',
    excerpt:
      'Daily answer writing sessions grounded in previous year question discussions, structured review, and actionable mentor feedback across every Mains paper.',
    bullets: [
      'GS Paper I, II, III & IV coverage',
      'Essay Writing & Daily Answer Writing',
      'PYQ Discussions',
      'Review & Feedback',
    ],
  },
  {
    id: 'optional-pillar',
    tag: 'Optional Coaching',
    title: 'Six Specialist UPSC Optional Subject Programmes',
    meta: 'Guided by Subject Faculty',
    image: '/images/pub-economy.jpg',
    excerpt:
      'Expert-led coaching in Public Administration, Tamil Literature, Geography, Political Science & IR (PSIR), Sociology, and Anthropology.',
    bullets: [
      'Public Administration & Political Science & IR (PSIR)',
      'Tamil Literature & Geography',
      'Sociology & Anthropology',
    ],
  },
  {
    id: 'testing-pillar',
    tag: 'Assessment & Mocks',
    title: 'Prelims Mock Tests, Subject-Wise Drills & Performance Review',
    meta: 'UPSC Test Series and Mock Exams',
    image: '/images/mosaic-library.jpg',
    excerpt:
      'Comprehensive evaluation built around Prelims mock tests, subject-wise tests, Mains answer writing, previous year questions, time management, and performance review.',
    bullets: [
      'Prelims Mock Tests & Subject-Wise Tests',
      'Mains Answer Writing & Previous Year Questions',
      'Time Management & Performance Review',
    ],
  },
];

export const TOP_ACHIEVERS = [
  {
    id: 'a1',
    name: 'Rajeshwari Suve M',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 2',
    initials: 'RS',
    accent: '#9E0B2B',
    column: 'left',
  },
  {
    id: 'a2',
    name: 'Arun Pandian N',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 213',
    initials: 'AP',
    accent: '#0F3843',
    column: 'right',
  },
  {
    id: 'a3',
    name: 'Kirubakaran N',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 439',
    initials: 'KN',
    accent: '#78071F',
    column: 'left',
  },
  {
    id: 'a4',
    name: 'Neya Flower S',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 515',
    initials: 'NF',
    accent: '#154552',
    column: 'right',
  },
  {
    id: 'a5',
    name: 'Subramania Bharathi',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 778',
    initials: 'SB',
    accent: '#9E0B2B',
    column: 'left',
  },
  {
    id: 'a6',
    name: 'Nishanth T',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 821',
    initials: 'NT',
    accent: '#0F3843',
    column: 'right',
  },
  {
    id: 'a7',
    name: 'Sanjay S',
    exam: 'UPSC IAS',
    rank: 'CSE AIR 953',
    initials: 'SS',
    accent: '#78071F',
    column: 'left',
  },
  {
    id: 'a8',
    name: 'Praveen Arockiaraj J',
    exam: 'UPSC IFoS',
    rank: 'IFoS AIR 102',
    initials: 'PA',
    accent: '#154552',
    column: 'right',
  },
  {
    id: 'a9',
    name: 'Arun Vadivarasan E',
    exam: 'UPSC IFoS',
    rank: 'IFoS AIR 128',
    initials: 'AV',
    accent: '#9E0B2B',
    column: 'left',
  },
];

export const ADMISSION_CATEGORIES = [
  'All Steps',
  'Admissions',
  'Learning Format',
  'Fees & Hours',
];

export const ADMISSION_ITEMS = [
  {
    id: 'step-1',
    date: 'STEP 01',
    category: 'Admissions',
    title: 'Contact Us',
    summary:
      'Reach our Anna Nagar admissions desk by phone (+91 96000 60393 / +91 96000 60349) or email info@decodeias.com.',
    venue: 'Counseling Helpline: 24/7 Active',
  },
  {
    id: 'step-2',
    date: 'STEP 02',
    category: 'Admissions',
    title: 'Attend Counselling',
    summary:
      'Meet with our academic counsellors to discuss your target exam, attempt year, and optional subject direction.',
    venue: 'Online & Anna Nagar, Chennai',
  },
  {
    id: 'step-3',
    date: 'STEP 03',
    category: 'Admissions',
    title: 'Choose Your Course',
    summary:
      'Select from Foundation, Mains Answer Writing, Test Series, Optional Coaching, Mains Momentum 2027, Conquer ’27, PCM UPSC 2028, or TNPSC Group 1, 2 & 4.',
    venue: 'Dual Mode (Online & Offline)',
  },
  {
    id: 'step-4',
    date: 'STEP 04',
    category: 'Admissions',
    title: 'Start Your Classes',
    summary:
      'Join classroom classes, live online lessons, and recorded sessions backed by digital study materials.',
    venue: 'Block Z, 5th Avenue, Anna Nagar',
  },
  {
    id: 'step-5',
    date: 'STEP 05',
    category: 'Admissions',
    title: 'Check Your Progress',
    summary:
      'Stay accountable through daily practice questions, weekly tests, PYQ discussions, and structured review & feedback.',
    venue: 'Continuous Mentor Review',
  },
  {
    id: 'format-info',
    date: 'DUAL MODE',
    category: 'Learning Format',
    title: 'Six Learning Formats Built for Consistency',
    summary:
      'Classroom classes, live online lessons, recorded classes, daily practice questions, weekly tests, and digital study materials.',
    venue: 'Online & Offline Access',
  },
  {
    id: 'fees-info',
    date: 'FEES & HOURS',
    category: 'Fees & Hours',
    title: 'Operating Hours & Fee Structure',
    summary:
      'Fees are not publicly listed and vary by program — contact the academy for details. Open Mon–Sat 9:00 AM–7:00 PM and Sun 10:00 AM–4:00 PM.',
    venue: 'Anna Nagar, Chennai - 600040',
  },
];

export const FEATURED_TRACKS = [
  {
    id: 'track-1',
    tag: '2027 Mains',
    title: 'Mains Momentum 2027',
    date: 'Dual Mode · Contact academy for schedule & fees',
  },
  {
    id: 'track-2',
    tag: '2027 Prelims',
    title: "Conquer '27 (Prelims Conquer 2027)",
    date: 'Dual Mode · Contact academy for schedule & fees',
  },
  {
    id: 'track-3',
    tag: '2028 Batch',
    title: 'PCM UPSC Batch 2028',
    date: 'Dual Mode · Contact academy for schedule & fees',
  },
  {
    id: 'track-4',
    tag: 'TNPSC',
    title: 'TNPSC Group 1, 2 & 4',
    date: 'Dual Mode · Contact academy for schedule & fees',
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'About',
    links: [
      { label: 'Our Approach', href: '#manifesto' },
      { label: 'Faculty & Mentors', href: '#faculty' },
      { label: 'Learning Modes', href: '#academy-life' },
      { label: 'Top Achievers', href: '#testimonials' },
    ],
  },
  {
    heading: 'Programmes',
    links: [
      { label: 'UPSC Foundation', href: '#programmes' },
      { label: 'Mains Answer Writing', href: '#programmes' },
      { label: 'Optional Subjects', href: '#programmes' },
      { label: 'Test Series & Mocks', href: '#programmes' },
    ],
  },
  {
    heading: 'Tracks',
    links: [
      { label: 'Mains Momentum 2027', href: '#news' },
      { label: "Conquer '27 Prelims", href: '#news' },
      { label: 'PCM UPSC Batch 2028', href: '#news' },
      { label: 'TNPSC Group 1, 2 & 4', href: '#news' },
    ],
  },
  {
    heading: 'Admissions',
    links: [
      { label: 'How to Enrol', href: '#events' },
      { label: 'Fee Enquiry', action: 'enrol' },
      { label: 'Counselling (24/7)', action: 'counselling' },
      { label: 'Meet All Faculty', action: 'faculty' },
    ],
  },
];
