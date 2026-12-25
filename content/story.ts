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
 *   2b Why        "Just a video editor?" — why an editor can run a brand; see the work
 *   3  Product    montage of the rooms, then the Mitrac C7 kiosk film (key: scale)
 *   3b Corporate  product, SaaS, launches; hire button
 *   3c Social     brand management: branding, scripts, content, copy
 *   3d Reels      workshop, kids and artist reels
 *   4  Culture    poets, singers, storytellers: the playbill (key: stage)
 *   4b Screen     a web series and a song, framed like cinema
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
    title: 'Moin Vahora · Editor, creative lead, Ahmedabad.',
    description:
      'Product films, SaaS demos and launch coverage for tech companies, plus brand campaigns, workshops and Sufi stage work. Moin Vahora edits, directs and leads creative, in India and Australia.',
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
    sub: 'Nine years. One discipline: make it land. The brief, the frame, the cut \u2014 whatever it takes.',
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

  /* 2b · Why: the question a recruiter has after the news desk ------------- */
  why: {
    chapter: 'Editor to brand',
    kicker: 'The obvious question',
    /** The headline: the edit strikes "Just" out of the label. */
    jab: 'Just',
    rest: ' a video editor?',
    lead: 'He started on the timeline. Now he runs the brand.',
    points: [
      {
        k: 'The edit is a brand decision.',
        v: 'Every cut chooses what people see, in what order, and what they feel at the end. He has made those calls since 2016, on news, film, music and products.',
      },
      {
        k: 'He already does the whole job.',
        v: 'Rangtaali in Melbourne, four editions run end to end: the script, the reels, the banners, the statics and the social.',
      },
      {
        k: 'Nothing gets lost in the handoff.',
        v: 'The person who writes the idea is the person who cuts it, so it reaches the post the way it was planned.',
      },
    ],
    pathLabel: 'The path',
    /** `lead: true` marks the brand and leadership years (drawn in ember). Editor years from LinkedIn, as on /work/film. */
    path: [
      { y: '2016', role: 'Video Editor',                   org: 'Gujarat Samachar',     lead: false },
      { y: '2019', role: 'Video Editor',                   org: 'GTPL Hathway',         lead: false },
      { y: '2021', role: 'Senior Video Editor',            org: 'Konze India',          lead: false },
      { y: '2023', role: 'Brand management',               org: 'Rangtaali, Melbourne', lead: true },
      { y: '2024', role: 'Creative Associate & Team Lead', org: 'Mantra Softech',       lead: true },
      { y: '2025', role: 'Creative Head',                  org: 'Rafinaama',            lead: true },
    ],
    /** Scrolls down to the Product chapter, where it holds on the kiosk film. */
    cta: { label: 'See the work', href: '#product' },
    more: { label: 'All work', href: '/work' },
  },

  /* 3 · Product: montage of the rooms, then the kiosk film ------------------ */
  scale: {
    chapter: 'Product',
    kicker: 'From the edit suite to the launch',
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
      note: 'Mitrac C7 kiosk film \u00b7 Mantra Softech \u00b7 2025',
      shot: 17,
    },
    after: 'Films that make kiosks, scanners and software look as good as they work.',
  },

  /* Player: a full film or reel with sound, over the page --------------- */
  player: { label: 'Film player', openDrive: 'Open in Google Drive', caseStudy: 'Case study', close: 'Close' },

  /* 3.2 · Corporate: the commercial side, for recruiters and companies ---- */
  corporate: {
    chapter: 'Corporate',
    kicker: 'Corporate & commercial \u00b7 Mantra Softech, 2024 \u2013 now',
    headline: 'Product films, SaaS demos and launches.',
    sub: 'Concept, shoot, edit and motion for a biometrics and AI company: kiosks, scanners, software and the events that launch them.',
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
      label: 'Hire Moin for corporate video',
      href: 'mailto:vahoramoin2896@gmail.com?subject=Corporate%20video%20enquiry',
    },
    more: { label: 'See all Tech & SaaS work', href: '/work?c=tech' },
  },

  /* 3.25 · Social: the brand side, so nobody files him under "editor" ------ */
  social: {
    chapter: 'Social',
    kicker: 'Social media \u00b7 brand management',
    /** Line one is the part people already credit him with; line two is the job. */
    title: ['Attention is the edit.', 'Perception is the brand.'],
    sub: 'Moin does both. He builds the look and the voice, writes his own scripts and copy, plans the content and runs the page, so the feed reads as one brand instead of a pile of posts.',
    hire: {
      label: 'Hire Moin to run your brand',
      href: 'mailto:vahoramoin2896@gmail.com?subject=Brand%20%26%20social%20enquiry',
    },
    more: { label: 'See all brand work', href: '/work?c=brand' },
    /** `art` picks the small artefact drawn on each card (see Social.tsx). */
    pillars: [
      { k: 'Branding', art: 'brand',  v: 'One look and one voice on every post and poster: the palette, the wordmark, the tone.' },
      { k: 'Script',   art: 'script', v: 'He writes his own scripts, so the hook and the story are planned before the camera rolls.' },
      { k: 'Content',  art: 'grid',   v: 'Countdowns, artist reveals, statics and reels, planned as one grid instead of one post at a time.' },
      { k: 'Copy',     art: 'copy',   v: 'Captions, posters and banners, written in the brand\u2019s own voice.' },
    ],
    /** Rangtaali's identity, from its case study: kumkum, marigold and temple night. */
    brand: {
      name: 'Rangtaali',
      note: 'Navratri \u00b7 Melbourne',
      palette: [
        { k: 'Kumkum',       hex: '#C8102E' },
        { k: 'Marigold',     hex: '#F5A623' },
        { k: 'Temple night', hex: '#1B1440' },
        { k: 'Chalk',        hex: '#F3EFE7' },
      ],
    },
    /** A reel script's shape: hook first. `w` is the width of the written line. */
    script: [
      { tc: '0:00', k: 'Hook',           w: 0.62 },
      { tc: '0:03', k: 'Story',          w: 0.92 },
      { tc: '0:20', k: 'Call to action', w: 0.44 },
    ],
    /** Rangtaali's campaign grid, as planned in its case study. */
    grid: ['Countdown', 'Artist reveal', 'Static', 'Countdown', 'Last call', 'Event night'],
    copy: [
      { k: 'Caption', w: 0.86 },
      { k: 'Poster',  w: 0.52 },
      { k: 'Banner',  w: 0.7 },
    ],
    case: {
      kicker: 'Case study \u00b7 Rangtaali, Melbourne',
      line: 'Four editions of a Navratri garba in Australia, run end to end as a brand, 2023 \u2013 2026.',
      label: 'Read the case study',
      href: '/work/rangtaali-australia',
    },
    also: {
      label: 'Also',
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
    title: ['Cut for the scroll.'],
    sub: 'Acting and casting workshops, a kids\u2019 workshop and artist reels he edited, vertical-first. Keep scrolling for the next one.',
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

  /* 4 \u00b7 Circle, repurposed as Range: five worlds, one person ------------ */
  circle: {
    chapter: 'Range',
    intro: 'He doesn\u2019t specialise. That\u2019s the point.',
    stops: [
      {
        year: '2025',
        place: 'Product & kiosk',
        line: 'Mitrac C7. A kiosk product film for Mantra Softech, shot and animated so the hardware reads as premium.',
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

  /* 4 \u00b7 Culture: the stage playbill ----------------------------------------- */
  stage: {
    chapter: 'Culture',
    kicker: 'Culture \u00b7 poetry, music and storytelling',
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

  /* 4b \u00b7 Screen: a web series and a song, framed like cinema --------------- */
  screen: {
    chapter: 'Screen',
    kicker: 'Screen \u00b7 a web series and a song',
    ratio: '2.39 : 1',
    caseStudy: 'Case study',
    items: [
      {
        title: 'Safar: A Poetic Journey',
        tag: 'Web series',
        year: '2021',
        role: 'Film',
        with: 'Dir. Prashant Deshaval',
        line: 'A Gujarati web series released on YouTube, starring Aanchal Shah, Ricky Kesariya and Manasi Oza.',
        img: '/images/svc-video-editing.jpg',
        href: '/work/safar-a-poetic-journey',
      },
      {
        title: 'Marhaba',
        tag: 'Song',
        year: '',
        role: 'Edit',
        with: 'Munaf Luhar',
        line: 'A song by Munaf Luhar, a tribute to Ustad Nusrat Fateh Ali Khan, cut inside the language of Sufi qawwali.',
        img: '/images/project-marhaba.jpg',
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
