/**
 * Home page story, in scroll order.
 *
 * The USP is versatility: Moin moves between worlds that don't usually share
 * a single creative — live sport, Sufi theatre, tech product films, brand
 * campaigns, documentary, music. The story shows that range with evidence,
 * not claims. Rangtaali is one proof point, not the main act.
 *
 * Section order:
 *   1  Hero    who he is — the range in four words
 *   1b IMDb    on the record
 *   2  Cut     where the discipline comes from: the news desk
 *   3  Scale   the rooms — ICC final, BMW, GFF, INBL, Gujarat Tourism
 *   4  Range   the breadth: five different kinds of work, five real projects
 *   5  Build   how he works: concept to delivery on one brand (Rangtaali)
 *   6  Cross   Australia
 *   7  Stage   the artists
 *   8  Moin    the person
 *   9  Contact
 */

export const storyShots = [
  '/images/hero-cinema.jpg',        //  0 hero
  '/images/svc-video-editing.jpg',  //  1 cut
  '/images/project-bmw.jpg',        //  2 scale
  '/images/project-gff.jpg',        //  3 scale
  '/images/project-mfs210.jpg',     //  4 scale
  '/images/project-inbl.jpg',       //  5 scale
  '/images/svc-photography.jpg',    //  6 scale
  '/images/project-icc.jpg',        //  7 scale hold
  '/images/project-aishwarya.jpg',  //  8 range / circle
  '/images/project-rangtaali.jpg',  //  9 build
  '/images/project-mitras.jpg',     // 10 cross
  '/images/project-ishq-sufiyana.jpg', // 11 stage
  '/images/project-bulleh-shah.jpg',   // 12 stage
  '/images/project-marhaba.jpg',       // 13 stage
  '/images/project-youforia.jpg',      // 14 stage
  '/images/portrait.jpg',              // 15 Moin
  '/images/svc-event-coverage.jpg',    // 16 contact
] as const;

export const story = {
  meta: {
    title: 'Moin Vahora · Editor, creative lead, Ahmedabad.',
    description:
      'From a World Cup final to a Sufi stage, from product films to brand campaigns — Moin Vahora edits, directs and leads creative across every format, in India and Australia.',
  },

  hud: { name: 'Moin Vahora', primary: { label: 'All work', href: '/work' }, contact: 'Contact' },

  contactPanel: {
    status: 'Taking on new projects',
    city: 'Ahmedabad',
    tz: 'Asia/Kolkata',
    title: ['Let\u2019s make something', 'people remember.'],
    email: 'vahoramoin2896@gmail.com',
    copy: 'Copy',
    copied: 'Copied',
    briefKicker: 'Start a brief',
    needLabel: 'What are you working on?',
    needs: ['Brand film', 'Campaign & social', 'Event coverage', 'Music & stage', 'Product film', 'The whole brand'],
    whenLabel: 'When do you need it?',
    whens: ['This month', 'Next 3 months', 'Just exploring'],
    briefLabel: 'Anything else?',
    briefPlaceholder: 'A line or two about the project \u2014 what it is, who it\u2019s for, what you want people to feel.',
    send: 'Send to Moin',
    subject: 'Project enquiry',
    links: [
      { label: 'Showreel', href: 'https://drive.google.com/drive/folders/1nstx6Bzyc5C8cnlcc5MHw32a-IYcIhM8' },
      { label: 'IMDb', href: 'https://www.imdb.com/name/nm11477653/' },
      { label: 'Instagram', href: 'https://www.instagram.com/moin_2896/' },
      { label: 'LinkedIn', href: 'https://in.linkedin.com/in/moin-vahora-2ba727120' },
    ],
    haptics: 'Haptics',
    hint: 'Press C anywhere \u00b7 Esc to close',
  },

  loader: {
    frames: [
      { src: '/images/project-icc.jpg',          label: 'ICC T20 Final' },
      { src: '/images/project-bmw.jpg',           label: 'BMW' },
      { src: '/images/project-bulleh-shah.jpg',   label: 'Bulleh Shah Project' },
      { src: '/images/project-gff.jpg',           label: 'Global Fintech Fest' },
      { src: '/images/project-mfs210.jpg',        label: 'MFS210' },
      { src: '/images/project-aishwarya.jpg',     label: 'Rafinaama' },
      { src: '/images/project-inbl.jpg',          label: 'INBL' },
      { src: '/images/project-rangtaali.jpg',     label: 'Rangtaali' },
      { src: '/images/project-ishq-sufiyana.jpg', label: 'Ishq Sufiyana' },
      { src: '/images/project-youforia.jpg',      label: 'Youforia' },
      { src: '/images/project-mitras.jpg',        label: 'Australia' },
      { src: '/images/project-marhaba.jpg',       label: 'Marhaba' },
    ],
  },

  /* 1 \u00b7 Hero ----------------------------------------------------------------- */
  hero: {
    chapter: 'Moin',
    kicker: 'Moin Vahora \u00b7 Ahmedabad',
    lead: 'I build',
    /**
     * Five words, five different worlds. The range is the point.
     * Each word is backed by a real project — no word without evidence.
     */
    words: [
      { w: 'Brands.',       img: '/images/project-bmw.jpg',           of: 'BMW' },
      { w: 'Films.',        img: '/images/hero-cinema.jpg',           of: 'Hellaro documentary' },
      { w: 'Stages.',       img: '/images/project-aishwarya.jpg',     of: 'Rafinaama' },
      { w: 'Campaigns.',    img: '/images/project-rangtaali.jpg',     of: 'Rangtaali' },
      { w: 'Moments.',      img: '/images/project-icc.jpg',           of: 'ICC T20 World Cup Final' },
    ],
    sub: 'Nine years. One discipline: make it land. The brief, the frame, the cut \u2014 whatever it takes.',
    imdb: { badge: 'IMDb', label: 'Featured on IMDb', cta: 'View credits', href: 'https://www.imdb.com/name/nm11477653/' },
    cue: 'Scroll',
    frameCaption: 'Now showing \u00b7 Selected work',
    credits: {
      title: 'Credits',
      list: [
        { role: 'Creative Head', what: 'Rafinaama \u00b7 50+ artists on stage' },
        { role: 'Creative Associate & Team Lead', what: 'Mantra Softech' },
        { role: 'Brand & campaign, four editions', what: 'Rangtaali \u00b7 Melbourne' },
        { role: 'Chief Editor', what: 'Iktara' },
        { role: 'Launch films', what: 'BMW iX \u00b7 MFS210' },
        { role: 'Coverage', what: 'ICC Men\u2019s T20 World Cup Final' },
        { role: 'Documentary', what: 'Hellaro \u00b7 National Award film' },
        { role: 'Content & concept', what: 'Navshakti Navratri' },
      ],
    },
  },

  /* 1b \u00b7 IMDb --------------------------------------------------------------- */
  imdb: {
    chapter: 'IMDb',
    badge: 'IMDb',
    kicker: 'Featured on IMDb',
    headline: 'Featured on IMDb.',
    sub: 'Moin Vahora is a credited editor on IMDb — one of the few independent creative professionals from Ahmedabad with a verified IMDb profile. His credits include The Mr. D Show and work across TV, film and digital.',
    credit: { title: 'The Mr. D Show \u2013 Get Funny with Dhwani', role: 'Editor', year: '2020', type: 'TV Series' },
    cta: 'View full IMDb credits',
    href: 'https://www.imdb.com/name/nm11477653/',
  },

  /* 2 \u00b7 Cut ------------------------------------------------------------------ */
  cut: {
    chapter: 'Cut',
    kicker: 'Where it started \u00b7 The news desk, 2016 \u2013 2021',
    sentence: [
      { t: 'Cut', k: true },
      { t: ' every' },
      { t: ' second' },
      { t: ' that' },
      { t: ' doesn\u2019t' },
      { t: ' earn' },
      { t: ' its' },
      { t: ' place,' },
      { t: ' down' },
      { t: ' to', k: true },
      { t: ' what', k: true },
      { t: ' matters', k: true },
      { t: '.', k: true },
    ],
    runtime: { from: 30, to: 4, label: 'Runtime' },
    after: 'Gujarat Samachar and GTPL Hathway taught him to edit against the clock. Every project since gets the same test.',
  },

  /* 3 · Scale --------------------------------------------------------------- */
  scale: {
    chapter: 'Scale',
    kicker: 'From the edit suite to the stadium',
    reel: [
      { title: 'BMW',              note: 'Launch event \u00b7 campaign films',          shot: 2 },
      { title: 'Rafinaama',        note: '50+ artists \u00b7 Mohd Rafi centenary',      shot: 12 },
      { title: 'Mantra Softech',   note: 'Product launch \u00b7 plant \u00b7 SaaS',     shot: 4 },
      { title: 'AIIM',             note: 'All India Influence Meet \u00b7 New Delhi',   shot: 3 },
      { title: 'Hellaro',          note: 'National Award film \u00b7 documentary',      shot: 0 },
      { title: 'Gujarat Tourism',  note: 'Madhavpur Melo \u00b7 Vibrant Gujarat',       shot: 6 },
      { title: 'Rangtaali',        note: 'Four editions \u00b7 Melbourne, Australia',   shot: 9 },
      { title: 'INBL',             note: 'Indian National Basketball League \u00b7 2022', shot: 5 },
      { title: 'Bulleh Shah Project', note: 'Abhivyakti \u00b7 Sufi theatre \u00b7 2025', shot: 12 },
      { title: 'Global Fintech Fest', note: 'Jio World Centre, Mumbai \u00b7 2025',    shot: 3 },
    ],
    hold: {
      title: 'ICC Men\u2019s T20 World Cup Final',
      note: 'For Gujarat Police \u00b7 Narendra Modi Stadium \u00b7 2026',
      shot: 7,
    },
    after: 'Live, on the day, with no second take.',
  },

  /* 4 \u00b7 Circle \u2014 repurposed as Range: five worlds, one person ----------- */
    /* 3.5 · Reels: hall-of-fame bento grid --------------------------------- */
  reels: {
    chapter: 'Reels',
    kicker: 'Selected reels',
    headline: 'The work people call him for.',
    items: [
      {
        title: 'Abhishek Shah',
        sub: 'Acting & casting workshop',
        href: 'https://drive.google.com/file/d/1wFcB004TbjXt_5W5ZEe5vLec_aRWNIAR/view?usp=drive_link',
        img: '/images/svc-cinematography.jpg',
        size: 'hero',
      },
      {
        title: 'Workshop reel',
        sub: 'Casting company',
        href: 'https://drive.google.com/file/d/1CAWVQ1OznM_G7ltf4dcF6nlHOC2gP1OA/view?usp=drive_link',
        img: '/images/project-bulleh-shah.jpg',
        size: 'tall',
      },
      {
        title: 'Acting reel',
        sub: 'Workshop series',
        href: 'https://drive.google.com/file/d/1AFH2v9uYUCLcvQ5oScVcDgWl1OJRWFAX/view?usp=drive_link',
        img: '/images/project-ishq-sufiyana.jpg',
        size: 'tall',
      },
      {
        title: 'Kids Workshop',
        sub: 'Event film \u00b7 2024',
        href: 'https://drive.google.com/file/d/1TemijOuuBFVmrpOZUB7a--3aoniQxfwR/view?usp=drive_link',
        img: '/images/svc-event-coverage.jpg',
        size: 'wide',
      },
      {
        title: 'Aishwarya Majmudar',
        sub: 'Campaign reels',
        href: 'https://drive.google.com/file/d/1wlMper2m5_MBJpxGlpTnPq86Rp9EN2kc/view?usp=drive_link',
        img: '/images/project-aishwarya.jpg',
        size: 'normal',
      },
      {
        title: 'Aaditya Gadhvi',
        sub: 'Artist reel',
        href: 'https://drive.google.com/file/d/1eZ_orl7N6gXBu4bsGa3PZmQyenuGIAzO/view?usp=drive_link',
        img: '/images/project-marhaba.jpg',
        size: 'normal',
      },
      {
        title: 'Ishani Dave',
        sub: 'Garba highlight',
        href: 'https://drive.google.com/file/d/1UPDw5_sRbmAu0azv_eto34gP4LIltXts/view?usp=drive_link',
        img: '/images/project-rangtaali.jpg',
        size: 'normal',
      },
      {
        title: 'INBL',
        sub: 'Basketball league reel',
        href: 'https://drive.google.com/file/d/1PeI0H9Vts7KDkJinMe9RmILPYCRLiUTG/view?usp=drive_link',
        img: '/images/project-inbl.jpg',
        size: 'normal',
      },
    ],
  },

circle: {
    chapter: 'Range',
    intro: 'He doesn\u2019t specialise. That\u2019s the point.',
    stops: [
      {
        year: '2026',
        place: 'Live sport',
        line: 'ICC T20 World Cup Final. Narendra Modi Stadium. 100,000 people. No rehearsal, no second take.',
      },
      {
        year: '2025',
        place: 'Sufi stage',
        line: 'Rafinaama. Creative Head. 50 artists, one night \u2014 a four-hour concert for the centenary of Mohd Rafi.',
      },
      {
        year: '2025',
        place: 'Tech & product',
        line: 'MFS210. India\u2019s first FAP 20 fingerprint scanner. Motion graphics, tight edit, premium feel.',
      },
      {
        year: '2024',
        place: 'Brand & social',
        line: 'Aishwarya Majmudar. Reels, campaign content and social \u2014 built around one of Gujarat\u2019s most recognisable voices.',
      },
      {
        year: '2019',
        place: 'Documentary',
        line: 'Hellaro. The National Award-winning Gujarati film. A garba a village forbade. He was there for the documentary.',
      },
    ],
    outro: 'Same eye. Completely different rooms.',
  },

  /* 5 \u00b7 Build --------------------------------------------------------------- */
  build: {
    chapter: 'Build',
    kicker: 'Concept to delivery \u00b7 Rangtaali, Australia',
    title: 'Watch one brand get built.',
    steps: [
      { k: 'Brief',   v: 'One sentence from the client.' },
      { k: 'Concept', v: 'A name, a palette, a feeling.' },
      { k: 'Frame',   v: 'Find the shot before the shoot.' },
      { k: 'Grade',   v: 'Give it the colour of the night.' },
      { k: 'Formats', v: 'One shoot, every screen.' },
      { k: 'Live',    v: 'Four editions. Still running.' },
    ],
    brief: 'Make one night in Melbourne feel like Navratri at home.',
    palette: [
      { name: 'Kumkum',       hex: '#C8102E' },
      { name: 'Marigold',     hex: '#F5A623' },
      { name: 'Temple night', hex: '#1B1440' },
      { name: 'Chalk',        hex: '#F3EFE7' },
    ],
    wordmark: 'Rangtaali',
    tagline: 'Navratri \u00b7 Melbourne',
    formats: [
      { k: 'Film',   note: '2.39 : 1', r: 2.39 },
      { k: 'Reel',   note: '9 : 16',   r: 9 / 16 },
      { k: 'Post',   note: '1 : 1',    r: 1 },
      { k: 'Banner', note: '3 : 1',    r: 3 },
    ],
    after: 'Script, reels, banners, statics and social, for four editions. The whole brand, not just the edit.',
    cta: { label: 'See the case study', href: '/work/rangtaali-australia' },
  },

  /* 6 \u00b7 Cross --------------------------------------------------------------- */
  cross: {
    chapter: 'Cross',
    kicker: 'Ahmedabad \u2192 Australia',
    from: { city: 'Ahmedabad', tz: 'Asia/Kolkata' },
    to:   { city: 'Australia', tz: 'Australia/Melbourne' },
    distance: '\u2248 10,100 km',
    title: ['Brands hire him.'],
    clientsFeatured: ['Aussizz Group \u00b7 Footscray', 'Grosco'],
    clients: ['FTS Visa Services \u00b7 Sydney', 'Malabar Gold & Diamonds \u00b7 Australia', 'Shubh Aus Group \u00b7 Rangtaali'],
    more: 'Also: Victory Group, AM Advisory, 1SELL, Organic Mantra and WholesaleSelect.com.',
    after: 'He knows the audience because he is from it: Indian families building a life far from home.',
  },

  /* 7 \u00b7 Stage --------------------------------------------------------------- */
  stage: {
    chapter: 'Stage',
    headline: ['Poets, singers, storytellers', 'trust him with their stage.'],
    bill: [
      { title: 'Safar: A Poetic Journey', who: 'Gujarati web series',             role: 'Film',                  year: '2021',    shot: 14 },
      { title: 'Iktara',              who: 'Hardik Dave \u00b7 Shabad Parikrama',  role: 'Chief Editor',          year: 'Ongoing', shot: 11 },
      { title: 'Rafinaama',           who: 'Mohd Rafi centenary \u00b7 50+ artists', role: 'Creative Head',        year: '2025',    shot: 12 },
      { title: 'The Bulleh Shah Project', who: 'Abhivyakti',                       role: 'Direction \u00b7 Camera \u00b7 Edit', year: '2025', shot: 12 },
      { title: 'Ishq Sufiyana',       who: 'Laksh Maheshwari',                    role: 'Camera \u00b7 Edit',     year: '2025',    shot: 11 },
      { title: 'Youforia: Parth',     who: 'Hrutul',                              role: 'Visual storytelling',   year: '2025',    shot: 14 },
      { title: 'Mohabbat Zindabad',   who: 'Live storytelling',                   role: 'Film',                  year: '2024',    shot: 14 },
      { title: 'Daastaan-e-Ghori',    who: 'Meet Dave',                           role: 'Film',                  year: '2023',    shot: 13 },
      { title: 'Marhaba',             who: 'Munaf Luhar',                         role: 'Edit',                  year: '',        shot: 13 },
    ],
  },

  /* 8 \u00b7 Moin --------------------------------------------------------------- */
  /* 7.5 · Work folders preview --------------------------------------- */
  folders: {
    chapter: 'Work',
    kicker: 'What he does',
    headline: 'Every kind of work.',
    sub: 'Open a folder.',
    cta: { label: 'See all work', href: '/work' },
  },

  self: {
    chapter: 'Moin',
    over: 'The person behind it',
    title: ['Moin Vahora.'],
    line: 'He listens first, frames second and cuts last. What he cares about is what the audience feels after the screen goes dark.',
    titles: [
      { role: 'Chief Editor',  org: 'Iktara' },
      { role: 'Creative Head', org: 'Rafinaama' },
      { role: 'Team Lead',     org: 'Mantra Softech' },
    ],
    facts: [
      { k: 'Since',  v: '2016, from the news desk' },
      { k: 'Does',   v: 'Concept, direction, camera, edit, brand and social' },
      { k: 'Speaks', v: 'English, Hindi, Gujarati' },
    ],
  },

  /* 9 \u00b7 Contact ------------------------------------------------------------ */
  end: {
    chapter: 'Contact',
    name: ['Moin', 'Vahora'],
    line: 'Have a project that needs to land? Start here.',
    work: { label: 'See all work', href: '/work' },
    links: [
      { label: 'Email',     href: 'mailto:vahoramoin2896@gmail.com' },
      { label: 'Showreel',  href: 'https://drive.google.com/drive/folders/1nstx6Bzyc5C8cnlcc5MHw32a-IYcIhM8' },
      { label: 'IMDb',      href: 'https://www.imdb.com/name/nm11477653/' },
      { label: 'Instagram', href: 'https://www.instagram.com/moin_2896/' },
      { label: 'LinkedIn',  href: 'https://in.linkedin.com/in/moin-vahora-2ba727120' },
    ],
    footer: '\u00a9 2026 Moin Vahora \u00b7 Ahmedabad',
  },
} as const;
