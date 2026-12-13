/**
 * Every project, for /work (index) and /work/[slug] (case study).
 *
 * Drive folder links are stored per project. Individual file links will be
 * added once Drive API access is configured.
 *
 * `draft: true` = headline facts confirmed, full write-up coming.
 * Images are open-licence stand-ins — replace with same filename.
 */

export type Category =
  | 'event'
  | 'sport'
  | 'tech'
  | 'launch'
  | 'brand'
  | 'stage'
  | 'music'
  | 'film'
  | 'tv'
  | 'culture'
  | 'australia'
  | 'testimonial';

export const categories: { id: Category | 'all'; label: string; note: string }[] = [
  { id: 'all',         label: 'Everything',           note: 'Every project in one list: sport to Sufi, SaaS to songs.' },
  { id: 'brand',       label: 'Brand campaigns',      note: 'Campaigns, reels, statics and social for brands in India, Australia and beyond.' },
  { id: 'event',       label: 'Events & exhibitions', note: 'A World Cup final, a fintech expo, car launches, league games, festival nights and TV shows.' },
  { id: 'australia',   label: 'Australia',            note: 'Brand and event work for clients in Melbourne and Sydney.' },
  { id: 'stage',       label: 'Stage & performance',  note: 'Concerts, Sufi theatre, storytelling evenings and live shows.' },
  { id: 'music',       label: 'Music & songs',        note: 'Songs, bhajan and shabad, and qawwali, cut to the music.' },
  { id: 'film',        label: 'Film, docs & series',  note: 'A National Award film documentary, web series, tourism films and documentary edits.' },
  { id: 'tv',          label: 'TV & digital series',  note: 'TV shows, web series and digital content \u2014 edited and produced.' },
  { id: 'culture',     label: 'Festivals & culture',  note: 'Navratri, saint poetry and a Gujarat fair: the culture the work comes from.' },
  { id: 'sport',       label: 'Sport',                note: 'A T20 World Cup final in Ahmedabad and India\u2019s national basketball league.' },
  { id: 'tech',        label: 'Tech & SaaS',          note: 'Product films, plant shoots and expo coverage for biometrics, SaaS and AI companies.' },
  { id: 'launch',      label: 'Launches',             note: 'Car launches for BMW and Mercedes, and Mantra Softech\u2019s devices and events.' },
  { id: 'testimonial', label: 'Testimonials',         note: 'What clients say about working with Moin.' },
];

/* Drive folder roots — used as fallback links per category */
const DRIVE = {
  reel:          'https://drive.google.com/drive/folders/1Wzr-bPNBHBoTgCzq5N-YanbRkVcmQ7Qg',
  ai:            'https://drive.google.com/drive/folders/1oYTzKPjxWCuW-bjC2zoYt7SiGOU2oRYV',
  bmw:           'https://drive.google.com/drive/folders/1SUhJiH_kiVsQUN497z1dtE3V-x6wyY3E',
  gujaratTourism:'https://drive.google.com/drive/folders/12CF3-_H__b93gMEUzvyJk4dcWUi7N7R1',
  itCompany:     'https://drive.google.com/drive/folders/14dJ_M7p8D7wdGKr8qt2AO_nWOswfa4i_',
  advertisement: 'https://drive.google.com/drive/folders/1IA6mjHGrAcym8Up-_wRiYfnvVuo4obC-',
  root:          'https://drive.google.com/drive/folders/1j2nGPfl3hUg6u4gPAyGEsr2fwsrdJ2jb',
};

export type MediaItem = {
  type: 'image' | 'video';
  src: string;
  caption?: string;
  /** YouTube/Vimeo embed URL, direct file, or Google Drive folder/file link */
  embed?: string;
  driveLink?: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  place: string;
  cats: Category[];
  role: string[];
  image: string;
  summary: string;
  brief?: string;
  challenge?: string;
  story: string[];
  outcome?: string;
  process?: { k: string; v: string }[];
  media?: MediaItem[];
  /** Direct link to the Drive folder for this project */
  driveFolder?: string;
  featured?: boolean;
  draft?: boolean;
};

const SHOWREEL = 'https://drive.google.com/drive/folders/1nstx6Bzyc5C8cnlcc5MHw32a-IYcIhM8';
export const showreelUrl = SHOWREEL;

export const projects: Project[] = [

  /* ── Film & TV ───────────────────────────────────────────────────── */

  {
    slug: 'safar-a-poetic-journey',
    title: 'Safar: A Poetic Journey',
    client: 'Dir. Prashant Deshaval',
    year: '2021',
    place: 'Gujarat',
    cats: ['film', 'tv'],
    role: ['Film'],
    image: '/images/svc-video-editing.jpg',
    summary: 'A Gujarati web series released on YouTube.',
    story: [
      'Safar: A Poetic Journey is a Gujarati web series released on YouTube on 17 January 2021, starring Aanchal Shah, Ricky Kesariya and Manasi Oza, produced by Dhruv Deshaval and Dipesh Gujarati and directed by Prashant Deshaval.',
    ],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  {
    slug: 'mr-d-show',
    title: 'The Mr. D Show \u2013 Get Funny with Dhwani',
    client: 'Palak Bhini \u00b7 Maroo TV',
    year: '2020',
    place: 'India',
    cats: ['tv', 'event'],
    role: ['Editor'],
    image: '/images/project-youforia.jpg',
    summary: 'Editor on the talk show featuring Dhwanii Gautam, aired on Maroo TV. Listed on IMDb.',
    story: [
      'The Mr. D Show \u2013 Get Funny with Dhwani is a TV talk show featuring comedian and actress Dhwanii Gautam, aired on Maroo TV in 2020.',
      'Moin edited the show. It is listed on IMDb under his credits. Palak Bhini was the production contact.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'PALAK_BHINNI_NEHA \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1lmwOinAgeJtblq62-FE-H8XVKjjogbXL/view?usp=drive_link',
    featured: true,
    draft: true,
  },

  {
    slug: 'hellaro-documentary',
    title: 'Hellaro: the documentary',
    client: 'Hellaro \u00b7 Dir. Abhishek Shah \u00b7 Compiled by Prateel Gupta',
    year: '2019',
    place: 'Gujarat',
    cats: ['film'],
    role: ['Documentary edit'],
    image: '/images/hero-cinema.jpg',
    summary: 'The documentary of the first Gujarati film to win the National Award for Best Feature Film.',
    story: [
      'Hellaro (2019), directed by Abhishek Shah, follows a group of women in a Kutch village who are forbidden to dance garba. It became the first Gujarati film to win the National Film Award for Best Feature Film.',
      'Moin worked on the documentary edit, compiled by Prateel Gupta.',
    ],
    driveFolder: DRIVE.reel,
    featured: true,
    draft: true,
  },

  {
    slug: 'abhishek-shah-acting-workshop',
    title: 'Acting workshop \u00b7 Abhishek Shah',
    client: 'Abhishek Shah',
    year: '2024\u20132026',
    place: 'Gujarat',
    cats: ['film', 'stage'],
    role: ['Film', 'Cinematography', 'Editing'],
    image: '/images/svc-cinematography.jpg',
    summary: 'An acting and casting workshop film with Abhishek Shah, director of National Award-winning Hellaro.',
    story: [
      'Abhishek Shah is the director of Hellaro and one of Gujarati cinema\u2019s best-known casting and acting coaches.',
      'Moin filmed and edited the workshop reels, capturing the process and energy of actors working under one of the craft\u2019s most respected names.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Abhishek Shah Casting Company Workshop Reel 02 Final \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Abhishek Shah Reel 03.4 (Vertical) \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1wFcB004TbjXt_5W5ZEe5vLec_aRWNIAR/view?usp=drive_link',
    featured: true,
    draft: true,
  },

  {
    slug: 'youforia-parth',
    title: 'Youforia: Parth',
    client: 'Team Youforia \u00b7 Hrutul',
    year: '2025',
    place: 'India',
    cats: ['film'],
    role: ['Visual storytelling', 'Editing'],
    image: '/images/project-youforia.jpg',
    summary: 'A 19-part cinematic series on the Bhagavad Gita.',
    story: [
      'A content series for Youforia\u2019s chapter Parth, created, written and directed by Hrutul. Across 19 cinematic posts, each built on a Gita shloka, it shows how modern life still echoes Arjuna\u2019s questions.',
    ],
    driveFolder: DRIVE.reel,
  },

  /* ── ICC & sport ─────────────────────────────────────────────────── */

  {
    slug: 'icc-t20-world-cup-final',
    title: 'ICC Men\u2019s T20 World Cup Final',
    client: 'Gujarat Police \u00b7 Ahmedabad Police',
    year: '2026',
    place: 'Narendra Modi Stadium, Ahmedabad',
    cats: ['event', 'sport'],
    role: ['Event coverage', 'Cinematography', 'Visual storytelling'],
    image: '/images/project-icc.jpg',
    summary: 'India vs New Zealand: the scale of the night, and the security operation that held it together.',
    story: [
      'Coverage of the ICC Men\u2019s T20 World Cup Final, India vs New Zealand, at Narendra Modi Stadium, made for Gujarat Police.',
      'The film follows the atmosphere of one of the biggest nights in world cricket and the coordination between Ahmedabad Police, Gujarat Police and specialised security teams.',
    ],
    driveFolder: DRIVE.root,
    featured: true,
  },

  {
    slug: 'inbl',
    title: 'INBL',
    client: 'Indian National Basketball League',
    year: '2022',
    place: 'India',
    cats: ['sport', 'event'],
    role: ['Videography', 'Photography', 'Editing', 'Social'],
    image: '/images/project-inbl.jpg',
    summary: 'Coverage, a promo reel and the plan to post it, cut to the pace of the game.',
    story: [
      'Event photography, videography and a promotional reel for the Indian National Basketball League, plus the marketing plan, shoot, edit and posting.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Reel - Indian National Basketball League (INBL) \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1PeI0H9Vts7KDkJinMe9RmILPYCRLiUTG/view?usp=drive_link',
  },

  /* ── AIIM ────────────────────────────────────────────────────────── */

  {
    slug: 'aiim-all-india-influence-meet',
    title: 'AIIM \u2013 All India Influence Meet',
    client: 'All India Influence Meet',
    year: '',
    place: 'India',
    cats: ['event', 'brand'],
    role: ['Event coverage', 'Cinematography', 'Editing'],
    image: '/images/project-gff.jpg',
    summary: 'Full event coverage of All India Influence Meet \u2014 India\u2019s flagship gathering of content creators.',
    story: [
      'All India Influence Meet (AIIM) is India\u2019s flagship event for content creators and digital influencers.',
      'Moin covered the event end to end: pre-event build-up, day coverage, speaker sessions and the closing reel.',
    ],
    driveFolder: 'https://drive.google.com/file/d/1bmLm106eY9YMlW0l6XM_UuNcUbs7yfyo/view?usp=drive_link',
    featured: true,
    draft: true,
  },

  /* ── Rangtaali ───────────────────────────────────────────────────── */

  {
    slug: 'rangtaali-australia',
    title: 'Rangtaali',
    client: 'Shubh Aus Group',
    year: '2023 \u2013 2026',
    place: 'Melbourne, Australia',
    cats: ['australia', 'event', 'brand', 'culture'],
    role: ['Brand management', 'Script', 'Reels', 'Banners & statics', 'Social media'],
    image: '/images/project-rangtaali.jpg',
    summary: 'Four editions of a Navratri garba in Australia, run end to end as a brand.',
    story: [
      'Rangtaali brings Navratri garba to the Gujarati community in Australia. Moin has run its marketing for four editions, from 2023 to 2026, for the Shubh Aus Group.',
      'The remit is the whole brand, not just the edit: writing the script, cutting the reels, designing banners and static posts, and running social media, so every touchpoint reads as one campaign.',
    ],
    process: [
      { k: 'Brief',       v: 'Make one night in Melbourne feel like Navratri at home.' },
      { k: 'Audience',    v: 'Gujarati families, students and new migrants across Australia.' },
      { k: 'Identity',    v: 'A palette of kumkum, marigold and temple night, and a wordmark that works on a poster and a phone.' },
      { k: 'Campaign',    v: 'Countdown reels, artist reveals, statics and a last call, planned as one grid.' },
      { k: 'Event night', v: 'Coverage on the night feeds next year\u2019s campaign.' },
    ],
    driveFolder: DRIVE.reel,
    featured: true,
  },

  /* ── BMW & automotive ────────────────────────────────────────────── */

  {
    slug: 'bmw',
    title: 'BMW',
    client: 'BMW',
    year: '2024',
    place: 'Ahmedabad & Rajkot',
    cats: ['launch', 'brand', 'event'],
    role: ['Launch event shoot', 'Cinematography', 'Editing'],
    image: '/images/project-bmw.jpg',
    summary: 'Launch event coverage and campaign films: the iX, BMW \u00d7 Iktara and Mother\u2019s Day.',
    story: [
      'A run of work for BMW: launch event coverage, the all-electric iX, the BMW \u00d7 Iktara activations in Ahmedabad and Rajkot, and a Mother\u2019s Day film.',
      'Premium automotive storytelling with clean cinematography and tightly paced edits for a luxury audience.',
    ],
    driveFolder: 'https://drive.google.com/file/d/1ZbIamuGAV8mDLzAVL_DcR8KX0ZOQNVy-/view?usp=drive_link',
    featured: true,
  },

  {
    slug: 'mercedes',
    title: 'Mercedes-Benz',
    client: 'Mercedes-Benz',
    year: '',
    place: 'Ahmedabad',
    cats: ['brand', 'event', 'launch'],
    role: ['Client review film', 'Cinematography', 'Editing'],
    image: '/images/project-bmw.jpg',
    summary: 'Client review film for Mercedes-Benz, shot and edited in Ahmedabad.',
    story: ['A client review film for Mercedes-Benz, shot and edited in Ahmedabad.'],
    driveFolder: 'https://drive.google.com/file/d/10bHqNoSZU2WDstIaA_jbBz2cqh7Rs8_N/view?usp=drive_link',
    draft: true,
  },

  /* ── Mantra Softech / Tech ───────────────────────────────────────── */

  {
    slug: 'mantra-softech',
    title: 'Mantra Softech',
    client: 'Mantra Softech',
    year: '2024 \u2013 now',
    place: 'Ahmedabad',
    cats: ['tech', 'launch', 'brand'],
    role: ['Creative Associate & Team Lead'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Plant shoot, product launches, GFF coverage and SaaS films, as creative team lead.',
    story: [
      'As Creative Associate and Team Lead at Mantra Softech, Moin leads the company\u2019s video work: the manufacturing plant shoot, the product launch event, coverage at Global Fintech Fest and films for its SaaS products.',
    ],
    media: [
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1aJvXLCGkHtP3X2n6oHDVW3GhI5JO_noL/view?usp=drive_link', caption: 'MANTRA Founders Day Event Celebration' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1pRlPTlTmAGAnYLYUfd7wjpKgEDNmR1Zg/view?usp=drive_link', caption: 'Mantra GFF Event Mumbai 2025' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1aJvXLCGkHtP3X2n6oHDVW3GhI5JO_noL/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mfs210',
    title: 'MFS210',
    client: 'Mantra Softech',
    year: '2025',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Editing', 'Motion graphics'],
    image: '/images/project-mfs210.jpg',
    summary: 'A product film that makes a biometric fingerprint scanner feel clear and premium.',
    story: [
      'A product film for the MFS210, India\u2019s first FAP 20 optical fingerprint scanner with hardware spoof detection. Tight editing and motion graphics make complex biometric technology easy to follow.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai, caption: 'MFS210 Product Video Vertical \u2014 Drive folder: AI Based' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1xnCsAXDg0poeI9t7smAtAmIOpu_WPBEc/view?usp=drive_link',
  },

  {
    slug: 'mitrac-c7',
    title: 'Mitrac C7',
    client: 'Mitrac',
    year: '',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Product film', 'Editing', 'Motion graphics'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product film for the Mitrac C7 kiosk.',
    story: ['A product film for the Mitrac C7, edited and finished with motion graphics.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai,        caption: 'MITRAS C7 Kiosk Video \u2014 Drive folder: AI Based' },
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Mitras Cuss Kiosk Video \u2014 Drive folder: IT Company' },
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Mitras Immigration Kiosk \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1iOIhfx4s3YafyTsrWyVs4ZC83aNEtJJj/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mactra',
    title: 'MACTRA',
    client: 'Mantra Softech \u00b7 MACTRA',
    year: '',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Product film', 'Teaser', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product launch films and teasers for MACTRA, including STQC certification and turret camera showcase.',
    story: [
      'A series of product films for MACTRA: launch films, teasers, the STQC certifications video and the turret camera showcase.',
    ],
    media: [
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/13PUx7pDWWg2a2RqsZKhA5TRz5pDDr79q/view?usp=drive_link', caption: 'MACTRA Launch Video' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1ocinD6aXje0xT3Xg3Yg_UVzVSYucrVsO/view?usp=drive_link', caption: 'MACTRA Teaser 01' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1rrzvhp-ZNTQFr5h7ljIOh2rAYDp3YJ8F/view?usp=drive_link', caption: 'MACTRA Teaser 02' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1dZMsn-cBfKSfROWW96gRZb4W3p273Us3/view?usp=drive_link', caption: 'MACTRA STQC Certification Video' },
    ],
    driveFolder: 'https://drive.google.com/file/d/13PUx7pDWWg2a2RqsZKhA5TRz5pDDr79q/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mantra-identity',
    title: 'Mantra Identity',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'brand'],
    role: ['Product film', 'Demo video', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Demo and product films for Mantra Identity \u2014 contactless biometrics, 2FA and AUA-KUA.',
    story: [
      'A set of product and demo films for Mantra Identity, covering contactless biometric authentication, two-factor authentication and the AUA-KUA workflow.',
    ],
    media: [
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1bTKcXnyiyfA37smX4zaS5QTf4iux3hDu/view?usp=drive_link', caption: 'Mantra Identity \u2013 Contactless Biometric Demo' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/19stc_JFHjBhGEofIA-sTGmhGoG97MozW/view?usp=drive_link', caption: 'Mantra Independence Day 2026' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1bTKcXnyiyfA37smX4zaS5QTf4iux3hDu/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'moxa1e',
    title: 'MOXA1E Product Launch',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Product launch video', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product launch video for the MOXA1E.',
    story: ['A product launch video for the MOXA1E, edited and delivered for the Mantra Softech lineup.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai, caption: 'MOXA1E Product Launch Video \u2014 Drive folder: AI Based' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1F9RakI001g6vU9F4bAGeEgxytyZdZygx/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mxface-school-safety',
    title: 'MxFace School Safety',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'brand'],
    role: ['Brand film', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'A school safety brand film for MxFace facial recognition.',
    story: ['A brand film for MxFace, Mantra Softech\u2019s facial recognition product, positioned around school safety.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai, caption: 'MxFace School Safety Video \u2014 Drive folder: AI Based' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1ZMGIlOH8PGEiqNCx2zoG9HSxDNpyba2L/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mantra-aerotech',
    title: 'Mantra Aerotech',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'brand'],
    role: ['Product usage film', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product usage film for Mantra Aerotech.',
    story: ['A product usage film for Mantra Aerotech.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai, caption: 'Mantra Aerotech Product Usage \u2014 Drive folder: AI Based' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1sntAstwW1w8k5Hywt5fRquhPlakAV-BK/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'zyris-ai',
    title: 'Zyris AI',
    client: 'Zyris AI',
    year: '',
    place: '',
    cats: ['tech', 'brand'],
    role: ['Brand film', 'Concept', 'Editing'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Brand film for Zyris AI \u2014 translating an AI product into a story people can feel.',
    story: [
      'Moin created the product launch video for Zyris AI, turning a technical AI product into a compelling visual story.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.ai, caption: 'Zyris Product Launch Video \u2014 Drive folder: AI Based' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1sxjSLaH42oe_IL6itIbwnh6y6It6flnT/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'global-fintech-fest-2025',
    title: 'Global Fintech Fest',
    client: 'GFF 2025 \u00b7 Mantra Softech',
    year: '2025',
    place: 'Jio World Centre, Mumbai',
    cats: ['event', 'tech'],
    role: ['Event coverage', 'Cinematography', 'Editing'],
    image: '/images/project-gff.jpg',
    summary: 'Three days of keynotes, launches and conversations, cut into one film.',
    story: [
      'Coverage of GFF 2025 at Jio World Centre, Mumbai. Over three days: keynotes, product showcases and conversations among global fintech leaders.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Mantra GFF Event Mumbai 2025 \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1pRlPTlTmAGAnYLYUfd7wjpKgEDNmR1Zg/view?usp=drive_link',
  },

  {
    slug: 'kondesk-konsign-konze',
    title: 'KONDESK \u00b7 Konsign \u00b7 KONZE',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'brand'],
    role: ['Product film', 'Demo video', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product and demo videos for the KONDESK, Konsign and KONZE product lines.',
    story: [
      'A series of product films for Mantra Softech\u2019s KONDESK visitor management system, Konsign digital signage and KONZE kiosk products.',
    ],
    media: [
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1aA0a5UyOCfE3S7W0E42PJpS0rQ-axDxp/view?usp=drive_link', caption: 'KONDESK Demo' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1to12CWMbE3KztcpCUTqTaAkQi0MRFI8J/view?usp=drive_link', caption: 'Konsign' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1-xnIK3DdNWwdOe7Ai9s15e0G8m2ZI7ov/view?usp=drive_link', caption: 'KONZE \u2013 Nepal' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1MjbxjK3rto-qupHsm3x_i-TYbuDCGDfE/view?usp=drive_link', caption: 'KONZE LED Ads' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1aA0a5UyOCfE3S7W0E42PJpS0rQ-axDxp/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'melo-31',
    title: 'Melo 31',
    client: 'Mantra Softech',
    year: '',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Product film', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Product film for the Melo 31.',
    story: ['A product film for the Melo 31.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Melo 31 Product \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/18GfcX7xkhDKhAQy0VU4x_iMnv2kHr11Z/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'bionic-fp6',
    title: 'Bionic FP6',
    client: 'Mantra Softech',
    year: '2025',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Product film', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Award product video for the Bionic FP6 fingerprint scanner.',
    story: ['A product video for the Bionic FP6, created for an award submission.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Bionic FP6 Product Video for Award \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1znWoQJrJQUwalOPiCod6Jl0wGHXGFYEW/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'pain-point-mikshi',
    title: 'Pain Point Mikshi Pre-Launch',
    client: 'Mikshi',
    year: '',
    place: 'India',
    cats: ['tech', 'launch'],
    role: ['Pre-launch film', 'Editing'],
    image: '/images/project-mfs210.jpg',
    summary: 'Pre-launch film for Mikshi.',
    story: ['A pre-launch film for the Mikshi product, building anticipation ahead of launch.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Pain Point Mikshi Pre Launch \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1UHUSimg_-iFIqoU-v0BLd5ceOQztv1NJ/view?usp=drive_link',
    draft: true,
  },

  /* ── Music & stage ───────────────────────────────────────────────── */

  {
    slug: 'iktara',
    title: 'Iktara',
    client: 'Hardik Dave',
    year: 'Ongoing',
    place: 'Gujarat',
    cats: ['music', 'stage'],
    role: ['Chief Editor'],
    image: '/images/project-marhaba.jpg',
    summary: 'Chief Editor for Iktara, the bhajan and shabad project of folk singer Hardik Dave.',
    story: [
      'Iktara began as an informal bhajan gathering of friends: Hardik Dave singing, Meet Dave on the one-string iktara, Parth Somani on udu. Its Shabad Parikrama concerts carry the words of saints such as Kabir, Gorakh, Gangasati and Bulleh Shah to young listeners.',
      'Moin is Iktara\u2019s Chief Editor.',
    ],
    driveFolder: DRIVE.reel,
    featured: true,
  },

  {
    slug: 'ishani-dave',
    title: 'Ishani Dave',
    client: 'Ishani Dave',
    year: '',
    place: 'Ahmedabad',
    cats: ['stage', 'music', 'brand'],
    role: ['Reel editing', 'Audio engineering', 'Concept'],
    image: '/images/project-ishq-sufiyana.jpg',
    summary: 'Acting reels, audio engineering and content for actress and performer Ishani Dave.',
    story: [
      'Moin works with Ishani Dave on her acting reels \u2014 crafting audition and portfolio content that shows range, not just moments.',
      'He also handles audio engineering for her work, bringing concept thinking so each reel tells something, not just shows something.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Ishani Dave Garba Highlight 01 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Ishani Dave Garba Highlight 02 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Ishani Dave Tour \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1UPDw5_sRbmAu0azv_eto34gP4LIltXts/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'aishwarya-majmudar',
    title: 'Aishwarya Majmudar',
    client: 'Aishwarya Majmudar',
    year: '2025',
    place: 'Gujarat',
    cats: ['music', 'stage', 'brand'],
    role: ['Reel editing', 'Concept', 'Social content'],
    image: '/images/project-aishwarya.jpg',
    summary: 'Reels, campaign content and social media for singer Aishwarya Majmudar.',
    story: [
      'Moin creates reels and campaign content for Aishwarya Majmudar, one of Gujarat\u2019s most recognisable classical and folk voices.',
    ],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aishwarya Majmudar 2 Days to Go 03 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aishwarya Majmudar Reel 3rd AUG 02 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aishwarya Majmudar Reel Version 02 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aishwarya Majmudar Reel Version 12 \u2014 Drive folder: Reel' },
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aishwarya Majmudar Reel Victory Group \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1wlMper2m5_MBJpxGlpTnPq86Rp9EN2kc/view?usp=drive_link',
    featured: true,
    draft: true,
  },

  {
    slug: 'aaditya-gadhvi',
    title: 'Aaditya Gadhvi',
    client: 'Aaditya Gadhvi',
    year: '',
    place: 'Gujarat',
    cats: ['music', 'stage'],
    role: ['Reel editing'],
    image: '/images/project-marhaba.jpg',
    summary: 'Reel for folk singer Aaditya Gadhvi.',
    story: ['A reel for Aaditya Gadhvi, one of Gujarat\u2019s prominent folk and devotional singers.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Aaditya Gadhvi Reel \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1eZ_orl7N6gXBu4bsGa3PZmQyenuGIAzO/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'santvani-trivedi',
    title: 'Santvani Trivedi',
    client: 'Santvani Trivedi',
    year: '',
    place: 'Gujarat',
    cats: ['music', 'stage'],
    role: ['Reel editing'],
    image: '/images/project-marhaba.jpg',
    summary: 'Reel for singer Santvani Trivedi.',
    story: ['A reel for Santvani Trivedi.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Santvani Trivedi \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/18edmL-3kFipgUtVbPFnI924E7ET-KMrU/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'rafinaama',
    title: 'Rafinaama',
    client: 'Surili Virasat \u00b7 Rajpath Club',
    year: '2025',
    place: 'Rajpath Club, Ahmedabad',
    cats: ['stage', 'music', 'event'],
    role: ['Creative Head'],
    image: '/images/project-aishwarya.jpg',
    summary: 'A four-hour Mohd Rafi centenary concert with 50+ artists on stage. Creative Head.',
    story: [
      'Rafinaama was a four-hour concert for the 100th birth year of Mohd Rafi, presented by Surili Virasat and Rajpath Club on 8 March 2025: fifteen singers and the Sandeep Christian orchestra, more than fifty artists on stage, in front of a giant LED backdrop.',
      'Moin was its Creative Head.',
    ],
    driveFolder: DRIVE.reel,
    featured: true,
  },

  {
    slug: 'bulleh-shah-project',
    title: 'The Bulleh Shah Project',
    client: 'Abhivyakti 2025',
    year: '2025',
    place: 'Ahmedabad',
    cats: ['stage', 'culture'],
    role: ['Creative direction', 'Cinematography', 'Editing'],
    image: '/images/project-bulleh-shah.jpg',
    summary: 'A contemporary Sufi performance built around Bulleh Shah\u2019s question: \u201cWho am I?\u201d',
    story: [
      'A contemporary performing-arts piece on the poetry of Bulleh Shah. Music, movement, theatre and visuals move from inner conflict to surrender.',
      'A minimal stage, atmospheric light and fluid choreography, filmed so each sequence plays as a moment of reflection rather than a record of a show.',
    ],
    driveFolder: DRIVE.reel,
  },

  {
    slug: 'ishq-sufiyana',
    title: 'Ishq Sufiyana',
    client: 'Laksh Maheshwari',
    year: '2025',
    place: 'Palladium Mall, Ahmedabad',
    cats: ['stage', 'music'],
    role: ['Cinematography', 'Event coverage', 'Editing'],
    image: '/images/project-ishq-sufiyana.jpg',
    summary: 'Storyteller Laksh Maheshwari\u2019s evening of Khusro, Bulleh Shah and Kabir.',
    story: [
      'Ishq Sufiyana is a musical storytelling evening by Laksh Maheshwari, told through the stories of Amir Khusro, Bulleh Shah and Kabir.',
      'Filming it meant moving with the rhythm of the qawwalis: a night where stories became prayers and the music became a bridge between the stage and the audience.',
    ],
    driveFolder: DRIVE.reel,
  },

  {
    slug: 'shabad-parikrama',
    title: 'Shabad Parikrama',
    client: 'Iktara \u00b7 Abhivyakti',
    year: '2022',
    place: 'Ahmedabad',
    cats: ['stage', 'music', 'culture'],
    role: ['Event film'],
    image: '/images/project-ishq-sufiyana.jpg',
    summary: 'Iktara\u2019s concert of saint poetry, at the Abhivyakti festival.',
    story: ['Shabad Parikrama is Iktara\u2019s concert of the words of saints, presented at Abhivyakti, Ahmedabad\u2019s arts festival.'],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  {
    slug: 'marhaba',
    title: 'Marhaba',
    client: 'Munaf Luhar',
    year: '',
    place: 'India',
    cats: ['music'],
    role: ['Editing'],
    image: '/images/project-marhaba.jpg',
    summary: 'A song by Munaf Luhar, a tribute to Ustad Nusrat Fateh Ali Khan.',
    story: ['Marhaba is a song by Munaf Luhar, a tribute to Ustad Nusrat Fateh Ali Khan. Editing it meant working inside the language of Sufi qawwali, where every line is about devotion and love.'],
    driveFolder: DRIVE.reel,
  },

  {
    slug: 'daastaan-e-ghori',
    title: 'Daastaan-e-Ghori',
    client: 'Meet Dave',
    year: '2023',
    place: '',
    cats: ['stage'],
    role: ['Film'],
    image: '/images/project-aishwarya.jpg',
    summary: 'A show by Meet Dave.',
    story: ['Daastaan-e-Ghori is a 2023 show by Meet Dave, who plays the iktara in Iktara.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Reel_Charan Kanya_Meet Dave \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1s6Cq-EbdWfi_ccyYpjDBg-M6Pst0uhri/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'mohabbat-zindabad',
    title: 'Mohabbat Zindabad',
    client: 'Live storytelling',
    year: '2024',
    place: '',
    cats: ['stage'],
    role: ['Film'],
    image: '/images/project-youforia.jpg',
    summary: 'A live storytelling show.',
    story: ['Mohabbat Zindabad is a live storytelling show.'],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  {
    slug: 'sab-theek-ho-jaega',
    title: 'Sab Theek Ho Jaega',
    client: 'Ashish Bagrecha',
    year: '',
    place: '',
    cats: ['stage'],
    role: ['Film'],
    image: '/images/project-bulleh-shah.jpg',
    summary: 'A show by poet Ashish Bagrecha.',
    story: ['Sab Theek Ho Jaega is a show by poet Ashish Bagrecha.'],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  {
    slug: 'mahahetwadi',
    title: 'Mahahetwadi',
    client: 'Mahahetwadi',
    year: '',
    place: 'Gujarat',
    cats: ['stage', 'culture'],
    role: ['Film', 'Editing'],
    image: '/images/project-aishwarya.jpg',
    summary: 'A film for Mahahetwadi.',
    story: ['Moin edited the Mahahetwadi film.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Mahahetwadi \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1s6Cq-EbdWfi_ccyYpjDBg-M6Pst0uhri/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'rangrez',
    title: 'Rangrez',
    client: 'Rangrez',
    year: '',
    place: 'Gujarat',
    cats: ['music', 'culture'],
    role: ['Editing'],
    image: '/images/project-marhaba.jpg',
    summary: 'A music edit for Rangrez.',
    story: ['Moin edited the Rangrez film.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Rangrez Moin Edit 02 \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1ZIufcETaCqWT6ooLIApGwdRKhUp60RpV/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'hoon-taaro-re',
    title: 'Hoon Taaro Re',
    client: 'Song',
    year: '',
    place: '',
    cats: ['music'],
    role: ['Film'],
    image: '/images/project-marhaba.jpg',
    summary: 'A Gujarati song.',
    story: ['Hoon Taaro Re is a song.'],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  /* ── Gujarat Tourism ─────────────────────────────────────────────── */

  {
    slug: 'gujarat-tourism',
    title: 'Gujarat Tourism',
    client: 'Gujarat Tourism',
    year: '2023',
    place: 'Gujarat',
    cats: ['film', 'culture'],
    role: ['Documentary edit', 'Film'],
    image: '/images/svc-photography.jpg',
    summary: 'A series of films for Gujarat Tourism — Madhavpur Melo, Vibrant Gujarat, Narayan Sarovar, Baroda Museum and the arts of Kutch.',
    story: [
      'A set of documentary films for Gujarat Tourism, each capturing a different face of Gujarat — the Madhavpur Melo fair, Vibrant Gujarat, Narayan Sarovar in Kutch, the Baroda Museum and the arts and crafts of Kutch.',
    ],
    media: [
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1qxOTh-HTcCOrw5Ej2jddJ9TP4nDaK2D7/view?usp=drive_link', caption: 'Madhavpur Story' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1OANdee7pgHqtgTssHAWYfibsp6aep5N2/view?usp=drive_link', caption: 'Vibrant Gujarat' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1J-bunwze-C3EbG8Kvgr5hhUvcqYHKPY0/view?usp=drive_link', caption: 'Narayan Sarovar, Kutch' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1kLwUuYsvnuNRh7ZETRlyc9c9AKcoeHUU/view?usp=drive_link', caption: 'Baroda Museum Trailer' },
      { type: 'video', src: '', driveLink: 'https://drive.google.com/file/d/1DADBLxbl6XYYM0Of602sqX4GgNAVWgue/view?usp=drive_link', caption: 'Arts & Craft of Kutch' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1qxOTh-HTcCOrw5Ej2jddJ9TP4nDaK2D7/view?usp=drive_link',
  },

  {
    slug: 'gujarat-ki-kahaniya',
    title: 'Gujarat ki Kahaniya',
    client: 'Gujarat Tourism',
    year: '',
    place: 'Gujarat',
    cats: ['film', 'culture'],
    role: ['Film', 'Editing'],
    image: '/images/svc-photography.jpg',
    summary: 'A Gujarat Tourism film \u2014 the stories of Gujarat, told in its own voice.',
    story: ['Gujarat ki Kahaniya is a film for Gujarat Tourism, capturing the stories, culture and spirit of Gujarat.'],
    driveFolder: DRIVE.gujaratTourism,
    draft: true,
  },

  /* ── Events & Navratri ───────────────────────────────────────────── */

  {
    slug: 'navshakti-navratri',
    title: 'Navshakti Navratri',
    client: 'Navshakti Navratri',
    year: '2022',
    place: 'Ahmedabad',
    cats: ['event', 'culture'],
    role: ['Concept & content'],
    image: '/images/svc-event-coverage.jpg',
    summary: 'The first edition of a Navratri built on community over crowds.',
    story: [
      'Navshakti Navratri was started in Ahmedabad in 2022 by Hardik Dave: no passes, no sponsors, only Indian instruments, and everyone in the circle.',
    ],
    driveFolder: DRIVE.reel,
  },

  /* ── Australia ───────────────────────────────────────────────────── */

  {
    slug: 'aussizz-group-footscray',
    title: 'Aussizz Group \u00b7 Footscray',
    client: 'Aussizz Group',
    year: '',
    place: 'Footscray, Melbourne',
    cats: ['australia', 'brand'],
    role: ['Brand content'],
    image: '/images/project-mitras.jpg',
    summary: 'Content for a migration and education consultancy in Melbourne.',
    story: ['Aussizz Group is a migration and education consultancy. Moin creates content for its Footscray office in Melbourne.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Aussizz Social Third Wave \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1nEmzA1ksPRQiqqR04FSUixPj2EPCO17A/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'malabar-gold-australia',
    title: 'Malabar Gold & Diamonds',
    client: 'Malabar Gold & Diamonds',
    year: '',
    place: 'Australia',
    cats: ['australia', 'brand'],
    role: ['Brand content'],
    image: '/images/project-baroda.jpg',
    summary: 'Content for the jeweller\u2019s Australian business.',
    story: ['Malabar Gold & Diamonds opened its first Australian store in 2024. Moin creates content for its Australian business.'],
    driveFolder: DRIVE.advertisement,
    draft: true,
  },

  {
    slug: 'fts-visa-services',
    title: 'FTS Visa Services',
    client: 'FTS Education & Visa Services',
    year: '',
    place: 'Sydney',
    cats: ['australia', 'brand'],
    role: ['Brand content'],
    image: '/images/svc-motion-graphics.jpg',
    summary: 'Content for a migration and education agency in Sydney.',
    story: ['FTS Education & Visa Services is a migration and education agency in Parramatta, Sydney.'],
    driveFolder: DRIVE.advertisement,
    draft: true,
  },

  {
    slug: 'employer-visa-reel',
    title: 'Employer Visa Reel',
    client: 'Australia \u00b7 Visa services',
    year: '',
    place: 'Australia',
    cats: ['australia', 'brand'],
    role: ['Reel editing'],
    image: '/images/project-mitras.jpg',
    summary: 'An employer visa reel for the Australian market.',
    story: ['A reel created for employer visa services in Australia.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Employer Visa Reel \u2014 Drive folder: Reel' },
    ],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  {
    slug: 'icef',
    title: 'ICEF',
    client: 'ICEF',
    year: '',
    place: '',
    cats: ['brand', 'event'],
    role: ['Display video', 'Webinar video', 'Editing'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Display and webinar videos for ICEF.',
    story: ['Display and webinar content for ICEF.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'ICEF_DISPLAY \u2014 Drive folder: IT Company' },
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'ICEF_DISPLAY Webinar Video \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1zyCBYlTgfi83GDM6BIwG_3KullyzDQVo/view?usp=drive_link',
    draft: true,
  },

  /* ── Other brand clients ─────────────────────────────────────────── */

  {
    slug: 'arham-trading',
    title: 'Arham Trading',
    client: 'Arham Trading',
    year: '',
    place: '',
    cats: ['brand'],
    role: ['Brand content'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Brand content for Arham Trading.',
    story: ['Moin creates brand content for Arham Trading.'],
    driveFolder: 'https://drive.google.com/file/d/1fOu6Pqnc_GCP0egwDGEYmlZxSQCCfTfU/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'honda',
    title: 'Honda',
    client: 'Honda',
    year: '2021',
    place: 'Ahmedabad',
    cats: ['brand', 'launch'],
    role: ['Ad film', 'Editing'],
    image: '/images/project-bmw.jpg',
    summary: 'Ad film for Honda \u2014 the Jazz Handbrack edition.',
    story: ['An ad film for Honda, cutting the Jazz Handbrack edition launch.'],
    driveFolder: 'https://drive.google.com/file/d/1lX6qisvm9UDs8FkGzyzOW5EpzKvFOzL6/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'oreva',
    title: 'Oreva',
    client: 'Oreva',
    year: '',
    place: 'Gujarat',
    cats: ['brand'],
    role: ['Brand film', 'Editing'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Brand film for Oreva.',
    story: ['A brand film for Oreva, one of Gujarat\u2019s largest electronics and home appliance manufacturers.'],
    driveFolder: 'https://drive.google.com/file/d/1M9fqeFOs1VnTxEgYGLwNcSKfmRtlnpmE/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'vilasa-amborsia',
    title: 'Vilasa Amborsia',
    client: 'Vilasa Amborsia',
    year: '2024',
    place: '',
    cats: ['brand'],
    role: ['Brand film', 'Logo film', 'Editing'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Logo and brand film for Vilasa Amborsia.',
    story: ['A logo and brand film for Vilasa Amborsia.'],
    driveFolder: 'https://drive.google.com/file/d/1k4OQeGKKjAxG2ca71c-B7RE3SIEV7B-G/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'am-advisory',
    title: 'AM Advisory',
    client: 'AM Advisory',
    year: '',
    place: 'Australia',
    cats: ['australia', 'brand'],
    role: ['Brand content', 'Reel editing'],
    image: '/images/svc-motion-graphics.jpg',
    summary: 'Brand content and reels for AM Advisory.',
    story: ['Brand content and Instagram reels for AM Advisory.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'AM Advisory Instagram Reel vertical 9-16 \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1-JgT2Twi6_NgTQNwsxUhQfmpRZVVHLLH/view?usp=drive_link',
    draft: true,
  },

  {
    slug: '1sell',
    title: '1SELL',
    client: '1SELL',
    year: '',
    place: 'Australia',
    cats: ['australia', 'brand'],
    role: ['Brand content', 'Reel editing'],
    image: '/images/svc-motion-graphics.jpg',
    summary: 'Brand reels for 1SELL.',
    story: ['Instagram reels for 1SELL.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: '1SELL Instagram Reel vertical 9-16 \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1IyuHsJSuC8gVPgrbTu9PUn-StZUxPPS1/view?usp=drive_link',
    draft: true,
  },

  ...(['Victory Group', 'Grosco', 'Organic Mantra', 'WholesaleSelect.com'] as const).map(
    (name, i): Project => ({
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
      title: name,
      client: name,
      year: '',
      place: '',
      cats: ['brand'] as Category[],
      role: ['Brand content'],
      image: [
        '/images/hero-portrait.jpg',
        '/images/svc-cinematography.jpg',
        '/images/svc-motion-graphics.jpg',
        '/images/svc-photography.jpg',
      ][i],
      summary: `Brand content for ${name}.`,
      story: [`Moin creates brand content for ${name}.`],
      driveFolder: DRIVE.advertisement,
      draft: true,
    }),
  ),

  {
    slug: 'kids-workshop',
    title: 'Kids Workshop',
    client: 'Kids Workshop',
    year: '2024',
    place: '',
    cats: ['brand', 'event'],
    role: ['Film', 'Editing'],
    image: '/images/svc-event-coverage.jpg',
    summary: 'A film for a kids\u2019 workshop event.',
    story: ['A film for a kids\u2019 workshop, shot and edited horizontally for broadcast.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Kids Workshop April 2024 horizontal 16-9 \u2014 Drive folder: Reel' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1TemijOuuBFVmrpOZUB7a--3aoniQxfwR/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'pre-webinar-reel',
    title: 'Pre-Webinar Reel',
    client: 'Client TBC',
    year: '',
    place: '',
    cats: ['brand'],
    role: ['Reel editing'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'A pre-webinar promotional reel.',
    story: ['A pre-webinar promotional reel.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.reel, caption: 'Pre Webinar Reel 2 \u2014 Drive folder: Reel' },
    ],
    driveFolder: DRIVE.reel,
    draft: true,
  },

  /* ── Testimonials ────────────────────────────────────────────────── */

  {
    slug: 'testimonial-swati-procorn',
    title: 'Swati Procorn \u2014 Testimonial',
    client: 'Swati Procorn',
    year: '',
    place: '',
    cats: ['testimonial'],
    role: ['Testimonial film'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Client testimonial from Swati Procorn.',
    story: ['Client testimonial from Swati Procorn on working with Moin.'],
    media: [
      { type: 'video', src: '', driveLink: DRIVE.itCompany, caption: 'Swati Procorn Testimonial \u2014 Drive folder: IT Company' },
    ],
    driveFolder: 'https://drive.google.com/file/d/1obyuyp4bOsJHb40WC4qwrVhB2-Pu4IHj/view?usp=drive_link',
    draft: true,
  },

  {
    slug: 'testimonial-work-it-company',
    title: 'Work IT Company \u2014 Testimonial',
    client: 'Work IT Company',
    year: '',
    place: '',
    cats: ['testimonial'],
    role: ['Testimonial film'],
    image: '/images/svc-creative-direction.jpg',
    summary: 'Testimonial from Work IT Company on working with Moin.',
    story: ['Testimonial from the team at Work IT Company. Showreel reference: work/it company.'],
    driveFolder: DRIVE.itCompany,
    draft: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The next project in the list (wraps), for the case study footer. */
export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export const countFor = (id: Category | 'all') =>
  id === 'all' ? projects.length : projects.filter((p) => p.cats.includes(id)).length;
