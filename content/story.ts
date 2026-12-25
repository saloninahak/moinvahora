/**
 * Home page story, in scroll order.
 *
 * The USP is versatility: Moin moves between worlds that don't usually share
 * a single creative — live sport, Sufi theatre, tech product films, brand
 * campaigns, documentary, music. The story shows that range with evidence,
 * not claims. Corporate and product work leads, for recruiters.
 *
 * Section order:
 *   1  Hero       who he is — the range in four words
 *   1b IMDb       on the record
 *   2  Cut        where the discipline comes from: the news desk
 *   2b Credits    "He's just a video editor." An end-credits roll, every name his; the cut lifts "just" (key: why)
 *   3  Product    montage of the rooms, then the Mitrac C7 kiosk film and a way to watch it (key: scale)
 *   3b Corporate  product, SaaS, launches; hire button
 *   3c Social     a brand season as an edit timeline: branding, script, content, copy, then the night
 *   3d Reels      workshop, kids and artist reels
 *   4  Culture    poets, singers, storytellers: the playbill, its act counter (key: stage)
 *   4b Screen     a film leader, then opening title cards for a web series and a song
 *   5  Range      the breadth: five different kinds of work, five real projects
 *   6  Cross      Australia
 *   8  Moin       the person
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
  '/corporate/mitrac-c7-bg.mp4',       // 17 Mitrac C7 kiosk film, a moving shot (poster: the .jpg beside it)
] as const;

export const story = {
  meta: {
    title: 'Moin Vahora \u00b7 Brand builder and creative lead, Ahmedabad',
    description:
      'Moin Vahora builds brands for companies and artists in India and Australia: the idea, the script, the content, the films and the launch. Creative Associate and Team Lead at Mantra Softech.',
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
      { src: '/images/project-mfs210.jpg',        label: 'Mitrac C7' },
      { src: '/images/project-bmw.jpg',           label: 'BMW' },
      { src: '/images/project-bulleh-shah.jpg',   label: 'Bulleh Shah Project' },
      { src: '/images/project-gff.jpg',           label: 'Global Fintech Fest' },
      { src: '/images/project-mfs210.jpg',        label: 'MFS210' },
      { src: '/images/project-aishwarya.jpg',     label: 'Rafinaama' },
      { src: '/images/project-inbl.jpg',          label: 'INBL' },
      { src: '/images/svc-event-coverage.jpg',    label: 'Kids Workshop' },
      { src: '/images/project-ishq-sufiyana.jpg', label: 'Ishq Sufiyana' },
      { src: '/images/project-youforia.jpg',      label: 'Youforia' },
      { src: '/images/project-mitras.jpg',        label: 'Australia' },
      { src: '/images/project-marhaba.jpg',       label: 'Marhaba' },
    ],
    role: 'Brand builder \u00b7 Creative lead',
    tag: ['From the first idea', 'to the brand it becomes.', 'Ahmedabad.'],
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
      { w: 'Products.',     img: '/images/project-mfs210.jpg',        of: 'MFS210 \u00b7 Mantra Softech' },
      { w: 'Moments.',      img: '/images/project-gff.jpg',           of: 'Global Fintech Fest' },
    ],
    sub: 'Brands, launches and stages for India and Australia. He starts with the audience and builds everything else around it.',
    imdb: { badge: 'IMDb', label: 'Featured on IMDb', cta: 'View credits', href: 'https://www.imdb.com/name/nm11477653/' },
    cue: 'Scroll',
    frameCaption: 'Now showing \u00b7 Selected work',
    credits: {
      title: 'Credits',
      list: [
        { role: 'Creative Head', what: 'Rafinaama \u00b7 50+ artists on stage' },
        { role: 'Creative Associate & Team Lead', what: 'Mantra Softech' },
        { role: 'Product & kiosk films', what: 'Mitrac C7 \u00b7 MACTRA \u00b7 SaaS demos' },
        { role: 'Chief Editor', what: 'Iktara' },
        { role: 'Launch films', what: 'BMW iX \u00b7 MFS210' },
        { role: 'Event coverage', what: 'Global Fintech Fest \u00b7 BMW' },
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
    sub: 'His screen credits are listed on IMDb, among them The Mr. D Show, a TV series on Maroo TV.',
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
    after: 'Five years on the news desk at Gujarat Samachar and GTPL Hathway, where a story had to land before the next one broke. Every brand he builds is held to the same test.',
  },

  /* 2b · Credits: an end-credits roll on black, read in the order a brand
     gets made, from the concept to the brand itself. The role is the big
     line; his name appears once, at the end, where a film puts its own. --- */
  why: {
    chapter: 'Credits',
    label: 'The credits',
    open: 'Idea to brand.',
    openSub: 'The roles he has played, in the order a brand needs them.',
    /** Every role is a real credit, with the work it comes from (see content/projects.ts). The last one is the point. */
    credits: [
      { role: 'Concept',          on: 'Navshakti Navratri \u00b7 Aishwarya Majmudar' },
      { role: 'Script',           on: 'Rangtaali, Melbourne' },
      { role: 'Direction',        on: 'The Bulleh Shah Project' },
      { role: 'Camera',           on: 'ICC T20 World Cup Final \u00b7 Ishq Sufiyana' },
      { role: 'Photography',      on: 'INBL' },
      { role: 'Edit',             on: 'Iktara, as Chief Editor \u00b7 The Mr. D Show, on IMDb' },
      { role: 'Documentary',      on: 'Hellaro, the National Award film' },
      { role: 'Motion graphics',  on: 'MFS210 \u00b7 Mitrac C7' },
      { role: 'Sound',            on: 'Ishani Dave' },
      { role: 'Copy',             on: 'Rangtaali \u00b7 banners and statics' },
      { role: 'Content',          on: 'Aishwarya Majmudar \u00b7 Aussizz Group' },
      { role: 'Social media',     on: 'Rangtaali \u00b7 INBL' },
      { role: 'Marketing plan',   on: 'INBL' },
      { role: 'Launches',         on: 'BMW \u00b7 Mantra Softech' },
      { role: 'Creative Head',    on: 'Rafinaama \u00b7 50+ artists on one stage' },
      { role: 'Team Lead',        on: 'Mantra Softech' },
      { role: 'Brand building',   on: 'Rangtaali \u00b7 four editions, run end to end' },
    ],
    close: 'Every credit, one name.',
    name: 'Moin Vahora',
    /** Scrolls down to the Product chapter, where it holds on the kiosk film. */
    cta: { label: 'See the work', href: '#product' },
    more: { label: 'All work', href: '/work' },
  },

  /* 3 · Product: montage of the rooms, then the kiosk film ------------------ */
  scale: {
    chapter: 'Product',
    kicker: 'From the brief to the launch',
    reel: [
      { title: 'BMW',              note: 'Launch event \u00b7 campaign films',          shot: 2 },
      { title: 'Rafinaama',        note: '50+ artists \u00b7 Mohd Rafi centenary',      shot: 12 },
      { title: 'Mantra Softech',   note: 'Product launch \u00b7 plant \u00b7 SaaS',     shot: 4 },
      { title: 'AIIM',             note: 'All India Influence Meet \u00b7 New Delhi',   shot: 3 },
      { title: 'Hellaro',          note: 'National Award film \u00b7 documentary',      shot: 0 },
      { title: 'Gujarat Tourism',  note: 'Madhavpur Melo \u00b7 Vibrant Gujarat',       shot: 6 },
      { title: 'Mitrac C7',        note: 'Kiosk product film \u00b7 Mantra Softech',    shot: 17 },
      { title: 'INBL',             note: 'Indian National Basketball League \u00b7 2022', shot: 5 },
      { title: 'Bulleh Shah Project', note: 'Abhivyakti \u00b7 Sufi theatre \u00b7 2025', shot: 12 },
      { title: 'Global Fintech Fest', note: 'Jio World Centre, Mumbai \u00b7 2025',    shot: 3 },
    ],
    /** The section's name is the kind of work; the film it holds on is the kicker. */
    hold: {
      title: 'Product',
      note: 'Kiosk product film \u00b7 2025',
      shot: 17,
    },
    after: 'Mitrac C7 for Mantra Softech: hardware filmed to look as good as it works.',
    /** The full film behind the hold, opened in the player (same film as the corporate wall's first tile). */
    watch: {
      label: 'Watch the film',
      drive: '1OjYPMOwr1mUhGG4sOu5IImnaBKRPzHET',
      title: 'Mitrac C7 kiosk',
      tag: 'Kiosk product film',
      client: 'Mantra AeroTech',
      runtime: '2:34',
      href: '/work/mitrac-c7',
    },
  },

  /* Player: a full film or reel with sound, over the page --------------- */
  player: { label: 'Film player', openDrive: 'Open in Google Drive', caseStudy: 'Case study', close: 'Close' },

  /* 3.2 · Corporate: the commercial side, for recruiters and companies ---- */
  corporate: {
    chapter: 'Corporate',
    kicker: 'Corporate & commercial \u00b7 2024 \u2013 now',
    headline: 'Mantra Softech, from brief to launch.',
    /** Set under the headline at lead size, so the role is read with it, not found in a caption. */
    role: 'Creative Associate and Team Lead',
    sub: 'He runs the video work for a biometrics and AI company: concept, shoot, edit and motion for kiosks, scanners, SaaS and the events that launch them.',
    hint: 'Tap any film to watch it in full',
    /**
     * The video wall. `asset` names the muted highlight loop and poster in
     * /public/corporate (cut from the full film with ffmpeg); `drive` is the
     * full film in the work drive, played in the lightbox. `area` places the
     * tile in the desktop bento grid (see .corp__wall in globals.css).
     */
    films: [
      { asset: 'mitrac-c7',    area: 'f', title: 'Mitrac C7 kiosk',         tag: 'Kiosk product film',     client: 'Mantra AeroTech',        runtime: '2:34', portrait: false, drive: '1OjYPMOwr1mUhGG4sOu5IImnaBKRPzHET', href: '/work/mitrac-c7' },
      { asset: 'mfs210',       area: 'a', title: 'MFS210',                  tag: 'Product launch \u00b7 vertical', client: 'Mantra Softech',  runtime: '1:02', portrait: true,  drive: '1pXtedu5JFgRQA0UZ2H4ycFzUMutvsV7e', href: '/work/mfs210' },
      { asset: 'm0183',        area: 'b', title: 'M0183',                   tag: 'Device film \u00b7 vertical',    client: 'Mantra Softech',  runtime: '0:36', portrait: true,  drive: '1DdDR-d8M1eA0_FUI9MufBMGRdF0kjKge', href: '' },
      { asset: 'konsign',      area: 's', title: 'Konsign',                 tag: 'SaaS demo',              client: 'E-signature software',   runtime: '1:53', portrait: false, drive: '1iXW6-qmHLAmzw0jpyMAf5AkrVjkdugzb', href: '/work/kondesk-konsign-konze' },
      { asset: 'mikshi',       area: 'k', title: 'Mikshi AI',               tag: 'AI SaaS pre-launch',     client: 'Video analytics',        runtime: '0:43', portrait: false, drive: '1kqWvNAr8OTkINNYZ_vULRWzYJeMkpn87', href: '/work/pain-point-mikshi' },
      { asset: 'mectra',       area: 'p', title: 'MECTRA',                  tag: 'Plant & brand film',     client: 'Manufacturing',          runtime: '0:49', portrait: false, drive: '1xNxu8KFYzACBglOr2LG4OpfNUMyRXApO', href: '' },
      { asset: 'gff',          area: 'g', title: 'Global Fintech Fest',     tag: 'Expo coverage',          client: 'Jio World Centre, 2025', runtime: '1:32', portrait: false, drive: '1R-su6ihEsnq-li9fLoTcFC_FTvdplQpL', href: '/work/global-fintech-fest-2025' },
      { asset: 'medo-31',      area: 'm', title: 'Medo 31',                 tag: 'Biometric product film', client: 'Mantra Softech',         runtime: '1:09', portrait: false, drive: '1EQiC7djsX5mQkE3qjdH4aOkjDMKP7iRX', href: '' },
      { asset: 'founders-day', area: 'd', title: 'Founders Day',            tag: 'Company event',          client: 'Mantra Softech',         runtime: '1:20', portrait: false, drive: '1r6obLDoedBMfR3vy4NvgQzWgnI7HjdIh', href: '/work/mantra-softech' },
    ],
    watch: 'Watch film',
    openDrive: 'Open in Google Drive',
    caseStudy: 'Case study',
    close: 'Close',
    hire: {
      label: 'Hire Moin for your next launch',
      href: 'mailto:vahoramoin2896@gmail.com?subject=Launch%20and%20product%20film%20enquiry',
    },
    more: { label: 'See all Tech & SaaS work', href: '/work?c=tech' },
  },

  /* 3.25 · Social: the season. A brand campaign laid out as an edit timeline:
     the editor's own tool, at the length of a brand. The playhead plays the
     Rangtaali season (from its case study); the monitor shows what he makes
     at each stop; the night opens the film. ------------------------------- */
  social: {
    chapter: 'Social',
    kicker: 'Social media \u00b7 brand management',
    /** Line one is the part people already credit him with; line two is the job. */
    title: ['Attention is the edit.', 'Perception is the brand.'],
    sub: 'A reel wins a minute. A brand is built over a season. For Rangtaali in Melbourne he has run four of them end to end: the brand, the script, the content, the copy and the page.',
    sequence: 'Rangtaali \u00b7 a Navratri season',
    ruler: 'Season',
    monitor: 'Program',
    /** Ruler segments: [label, start, end] as fractions of the season. */
    phases: [
      ['Brief', 0, 0.14],
      ['Identity', 0.14, 0.3],
      ['Build-up', 0.3, 0.62],
      ['Countdown', 0.62, 0.9],
      ['Night', 0.9, 1],
    ],
    /** The four parts of the job; each one is a stop for the playhead and lights its track. */
    pillars: [
      { k: 'Branding', track: 'brand',   at: [0, 0.3],     v: 'The brief, the palette, the wordmark and the tone, set once and held on every post.' },
      { k: 'Script',   track: 'script',  at: [0.3, 0.48],  v: 'He writes his own scripts, so every reel is planned before the camera rolls.' },
      { k: 'Content',  track: 'content', at: [0.48, 0.7],  v: 'Artist reveals, countdowns and statics, planned as one grid instead of one post at a time.' },
      { k: 'Copy',     track: 'copy',    at: [0.7, 0.9],   v: 'Captions, banners and the last call, written in the brand\u2019s own voice.' },
    ],
    /** Tracks top to bottom, like an edit: clips are [start, end, label]. */
    tracks: [
      { id: 'copy',    k: 'Copy',    v: 'V4', clips: [[0.46, 0.6, 'Captions'], [0.64, 0.76, 'Banners'], [0.78, 0.9, 'Last call']] },
      { id: 'content', k: 'Content', v: 'V3', clips: [[0.34, 0.46, 'Artist reveal'], [0.47, 0.58, 'Artist reveal'], [0.59, 0.68, 'Statics'], [0.69, 0.8, 'Countdown'], [0.81, 0.9, 'Countdown']] },
      { id: 'script',  k: 'Script',  v: 'V2', clips: [[0, 0.13, 'Brief'], [0.3, 0.45, 'Reel scripts'], [0.62, 0.74, 'Countdown scripts']] },
      { id: 'brand',   k: 'Brand',   v: 'V1', clips: [[0, 1, 'Rangtaali \u00b7 kumkum, marigold, temple night']] },
    ],
    /** Posts going out on the page, drawn like an audio track under the picture. */
    posts: { k: 'Page', v: 'A1', at: [0.36, 0.4, 0.45, 0.5, 0.55, 0.6, 0.64, 0.68, 0.71, 0.74, 0.77, 0.8, 0.83, 0.85, 0.87, 0.89, 0.92, 0.95, 0.97] },
    brief: {
      k: 'The brief',
      line: 'Make one night in Melbourne feel like Navratri at home.',
      for: 'For Gujarati families, students and new migrants across Australia.',
    },
    /** Rangtaali's identity, from its case study: kumkum, marigold and temple night. */
    brand: {
      name: 'Rangtaali',
      note: 'Navratri \u00b7 Melbourne',
      palette: [
        { k: 'Kumkum',       hex: '#C8102E' },
        { k: 'Marigold',     hex: '#F5A623' },
        { k: 'Temple night', hex: '#1B1440' },
      ],
    },
    /** A reel script's shape, hook first. `w` is the length of the written line. */
    script: {
      head: 'Reel \u00b7 artist reveal',
      by: 'Written by Moin Vahora',
      lines: [
        { tc: '0:00', k: 'Hook',           w: [0.7, 0.46] },
        { tc: '0:03', k: 'Story',          w: [0.94, 0.88, 0.62] },
        { tc: '0:20', k: 'Call to action', w: [0.52] },
      ],
    },
    /** The grid as planned: the order the page fills in. */
    grid: ['Artist reveal', 'Static', 'Artist reveal', 'Countdown', 'Static', 'Countdown', 'Last call', 'Countdown', 'Event night'],
    copy: [
      { k: 'Caption',   w: 0.88 },
      { k: 'Banner',    w: 0.56 },
      { k: 'Last call', w: 0.72 },
    ],
    /** The night: the film window opens on the event itself. */
    night: {
      shot: 9,
      kicker: 'Event night \u00b7 Rangtaali, Melbourne',
      title: 'Four editions. Still running.',
      line: 'The brand, the script, the reels, the banners, the statics and the social, 2023 \u2013 2026. Coverage on the night feeds next year\u2019s campaign.',
    },
    hire: {
      label: 'Hire Moin to run your brand',
      href: 'mailto:vahoramoin2896@gmail.com?subject=Brand%20%26%20social%20enquiry',
    },
    case: { label: 'Read the Rangtaali case study', href: '/work/rangtaali-australia' },
    also: {
      label: 'Brand and social work for',
      items: [
        { t: 'Aishwarya Majmudar', href: '/work/aishwarya-majmudar' },
        { t: 'INBL',               href: '/work/inbl' },
        { t: 'Navshakti Navratri', href: '/work/navshakti-navratri' },
        { t: 'Aussizz Group',      href: '/work/aussizz-group-footscray' },
        { t: 'AM Advisory',        href: '/work/am-advisory' },
        { t: '1SELL',              href: '/work/1sell' },
      ],
    },
  },

  /* 3.3 \u00b7 Reels: scrolled like Instagram -------------------------------- */
  reels: {
    chapter: 'Reels',
    kicker: 'Reels \u00b7 workshops, kids & artists',
    title: ['Built for the scroll.'],
    sub: 'Vertical-first reels for acting workshops, a kids\u2019 workshop and artists on tour. Keep scrolling for the next one.',
    label: 'Reels edited by Moin Vahora',
    short: 'Workshops, kids & artists',
    handle: 'moin_2896',
    profile: 'https://www.instagram.com/moin_2896/',
    follow: 'Follow',
    followLong: 'Follow @moin_2896 on Instagram',
    editedBy: 'Edited by Moin Vahora.',
    audio: 'Original audio',
    like: 'Like',
    soundOn: 'Sound',
    soundOff: 'Mute',
    full: 'Full reel',
    hint: 'Scroll for the next reel',
    /**
     * `asset` names the 12-second clip (with sound) and its poster in
     * /public/reels, cut from the full reel with ffmpeg. `drive` is the full
     * reel in the work drive, opened in the player. `portrait: false` means
     * the full reel is landscape.
     */
    items: [
      { asset: 'abhishek-shah',      title: 'Abhishek Shah',      sub: 'Acting & casting workshop',          runtime: '0:59', portrait: true,  drive: '1wFcB004TbjXt_5W5ZEe5vLec_aRWNIAR' },
      { asset: 'casting-workshop',   title: 'Workshop reel',      sub: 'Abhishek Shah Casting Company',      runtime: '1:04', portrait: true,  drive: '1CAWVQ1OznM_G7ltf4dcF6nlHOC2gP1OA' },
      { asset: 'acting-reel',        title: 'Acting reel',        sub: 'Workshop series',                    runtime: '0:53', portrait: true,  drive: '1AFH2v9uYUCLcvQ5oScVcDgWl1OJRWFAX' },
      { asset: 'kids-workshop',      title: 'Kids Workshop',      sub: 'Acting workshop for kids \u00b7 2024', runtime: '1:35', portrait: false, drive: '1TemijOuuBFVmrpOZUB7a--3aoniQxfwR' },
      { asset: 'aishwarya-majmudar', title: 'Aishwarya Majmudar', sub: 'Concert promo \u00b7 Sydney',          runtime: '0:54', portrait: true,  drive: '1wlMper2m5_MBJpxGlpTnPq86Rp9EN2kc' },
      { asset: 'aaditya-gadhvi',     title: 'Aaditya Gadhvi',     sub: 'Artist reel',                        runtime: '0:52', portrait: true,  drive: '1eZ_orl7N6gXBu4bsGa3PZmQyenuGIAzO' },
      { asset: 'ishani-dave',        title: 'Ishani Dave',        sub: 'Tour announcement \u00b7 Canada & U.S.', runtime: '0:42', portrait: true, drive: '1UPDw5_sRbmAu0azv_eto34gP4LIltXts' },
      { asset: 'inbl',               title: 'INBL',               sub: 'Sponsor announcement reel',          runtime: '0:21', portrait: false, drive: '1PeI0H9Vts7KDkJinMe9RmILPYCRLiUTG' },
    ],
  },

  /* 5 \u00b7 Range: the audiences he builds for. The audience is the big line;
     the year and the work sit under it. ----------------------------------- */
  circle: {
    chapter: 'Range',
    intro: 'Every brand talks to someone. He finds out who first.',
    stops: [
      {
        year: '2024 \u2013 now',
        place: 'Tech buyers',
        line: 'Mantra Softech. Biometric scanners, kiosks and SaaS, made clear in a minute and premium enough to trust.',
      },
      {
        year: '2025',
        place: 'Concert audiences',
        line: 'Rafinaama. A four-hour Mohd Rafi centenary with 50+ artists on one stage, with Moin as its Creative Head.',
      },
      {
        year: '2023 \u2013 2026',
        place: 'Families far from home',
        line: 'Rangtaali, Melbourne. Navratri for the Gujarati community in Australia, run as a brand for four editions.',
      },
      {
        year: '2025',
        place: 'An artist\u2019s fans',
        line: 'Aishwarya Majmudar. Reels and campaign content around one of Gujarat\u2019s best-known voices.',
      },
      {
        year: '2019',
        place: 'Cinema audiences',
        line: 'Hellaro. The documentary of the first Gujarati film to win the National Award for Best Feature Film.',
      },
    ],
    outro: 'Five audiences. Same instinct.',
  },

  /* 6 \u00b7 Cross: Australia. Two clients lead; the rest share one line of equals. */
  cross: {
    chapter: 'Cross',
    kicker: 'Ahmedabad \u2192 Australia',
    from: { city: 'Ahmedabad', tz: 'Asia/Kolkata' },
    to:   { city: 'Australia', tz: 'Australia/Melbourne' },
    distance: '\u2248 10,100 km',
    title: ['Brands in Australia hire him.'],
    lead: 'He knows the audience because he is part of it: Indian families building a life far from home.',
    featured: [
      { name: 'Victory Group', note: 'Brand content and reels' },
      { name: 'Aussizz Group', note: 'Migration and education, Footscray, Melbourne' },
    ],
    also: {
      label: 'Also',
      items: ['Grosco', 'FTS Visa Services', 'Malabar Gold & Diamonds', 'Shubh Aus Group', 'AM Advisory', '1SELL', 'Organic Mantra', 'WholesaleSelect.com'],
    },
  },

  /* 4 \u00b7 Culture: the stage playbill ----------------------------------------- */
  stage: {
    chapter: 'Culture',
    kicker: 'Culture \u00b7 poetry, music and storytelling',
    /** The section's name, set huge and hollow behind the playbill; the act counter reads like a theatre programme. */
    ghost: 'Culture',
    act: 'Act',
    headline: ['Poets, singers, storytellers', 'trust him with their stage.'],
    /** Rows without a role or year leave them out. */
    bill: [
      { title: 'Amandeep',            who: 'Poetry show',                         role: '',                      year: '',        shot: 14 },
      { title: 'Iktara',              who: 'Hardik Dave \u00b7 Shabad Parikrama',  role: 'Chief Editor',          year: 'Ongoing', shot: 11 },
      { title: 'Rafinaama',           who: 'Mohd Rafi centenary \u00b7 50+ artists', role: 'Creative Head',        year: '2025',    shot: 12 },
      { title: 'The Bulleh Shah Project', who: 'Abhivyakti',                       role: 'Direction \u00b7 Camera \u00b7 Edit', year: '2025', shot: 12 },
      { title: 'Ishq Sufiyana',       who: 'Laksh Maheshwari',                    role: 'Camera \u00b7 Edit',     year: '2025',    shot: 11 },
      { title: 'Youforia: Parth',     who: 'Hrutul',                              role: 'Visual storytelling',   year: '2025',    shot: 14 },
      { title: 'Mohabbat Zindabad',   who: 'Live storytelling',                   role: 'Film',                  year: '2024',    shot: 14 },
      { title: 'Daastaan-e-Ghoi',     who: 'Meet Dave',                           role: 'Film',                  year: '2023',    shot: 13 },
    ],
  },

  /* 4b \u00b7 Screen: the screening. A film leader counts down, then each work
     gets its opening title card, its name glossed in its own script. ------ */
  screen: {
    chapter: 'Screen',
    kicker: 'Screen \u00b7 a web series and a song',
    leader: { start: 'Picture start', count: [3, 2, 1] },
    name: 'Moin Vahora',
    caseStudy: 'Case study',
    /** `script` is the word in Urdu; `gloss` reads like a dictionary entry. Facts from content/projects.ts. */
    items: [
      {
        word: 'Safar',
        rest: 'A Poetic Journey',
        script: '\u0633\u0641\u0631',
        gloss: ['safar', 'noun', 'a journey'],
        tag: 'Web series',
        when: 'Gujarati \u00b7 YouTube \u00b7 17 January 2021',
        credits: [
          ['Starring', 'Aanchal Shah \u00b7 Ricky Kesariya \u00b7 Manasi Oza'],
          ['Directed by', 'Prashant Deshaval'],
          ['Produced by', 'Dhruv Deshaval \u00b7 Dipesh Gujarati'],
        ],
        role: 'Film',
        shot: 1,
        href: '/work/safar-a-poetic-journey',
      },
      {
        word: 'Marhaba',
        rest: '',
        script: '\u0645\u0631\u062d\u0628\u0627',
        gloss: ['marhaba', 'interjection', 'welcome'],
        tag: 'Song',
        when: 'Sufi qawwali',
        credits: [
          ['A song by', 'Munaf Luhar'],
          ['A tribute to', 'Ustad Nusrat Fateh Ali Khan'],
        ],
        role: 'Edit',
        shot: 13,
        href: '/work/marhaba',
      },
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
    line: 'He starts with the audience: who they are, what they already believe and what would make them care. Then he builds the brand, the film and the launch around that.',
    titles: [
      { role: 'Brand management', org: 'Rangtaali, Melbourne' },
      { role: 'Creative Head',    org: 'Rafinaama' },
      { role: 'Team Lead',        org: 'Mantra Softech' },
    ],
    facts: [
      { k: 'Builds', v: 'Brands, campaigns, films and launches' },
      { k: 'For',    v: 'India and Australia, since 2016' },
      { k: 'Speaks', v: 'English, Hindi, Gujarati' },
    ],
  },

  /* 9 \u00b7 Contact ------------------------------------------------------------ */
  end: {
    chapter: 'Contact',
    name: ['Moin', 'Vahora'],
    line: 'Have a brand to build? Start here.',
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
