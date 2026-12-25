'use client';

/**
 * The home page story: chapters over one WebGL stage. Each chapter has
 * one set-piece that uses the craft it is about:
 *   Hero    calm: who he is and the proof, on the first screen
 *   Cut     the sentence is edited down live as you scroll
 *   Credits "Idea to brand.": an end-credits roll of the roles he has played, in
 *           the order a brand needs them; his name once, at the end (Why)
 *   Product hard-cut montage that stops on the Mitrac C7 kiosk film (Scale)
 *   Corporate  product, SaaS and launch films, with a hire button
 *   Social  a brand season laid out as an edit timeline; the playhead plays it
 *   Reels   workshop, kids and artist reels
 *   Culture a playbill that scrolls past while the picture breathes to sound (Stage)
 *   Screen  a film leader counts down, then opening title cards for each work
 *   Range   a ring of frames that widens one audience at a time (Circle)
 *   Cross   live Ahmedabad and Melbourne clocks, a flight line, clients
 *   Moin    focus racks onto the person; his titles
 *   Contact his name, the links
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { direct, lerp, range, smooth, steps } from '@/lib/director';
import { Chapter, Lines, enterShot, setVar, showItem, showSteps } from '@/components/film/kit';
import { story, storyShots } from '@content/story';
import { Haptic, hapticOnChange, buzz } from '@/lib/haptics';
import { Hero } from '@/components/story/Hero';
import { Why } from '@/components/story/Why';
import { Social } from '@/components/story/Social';
import { Screen } from '@/components/story/Screen';
import { categories, projects, type Category } from '@content/projects';
import { director } from '@/lib/director';
import { pauseScroll, scrollToTarget } from '@/lib/lenis';
import { useMemo } from 'react';

const shotSrc = (i: number) => storyShots[Math.max(0, Math.min(storyShots.length - 1, i))];
const pad2 = (n: number) => String(Math.round(n)).padStart(2, '0');
const ext = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

/* ======================================================================
   1.5 · IMDb: dedicated credit section
   ====================================================================== */

function Imdb() {
  const c = story.imdb;
  return (
    <Chapter
      name={c.chapter}
      length={1.4}
      drive={(_p, _l, _el) => { direct({ shot: 15, win: 0, dim: 0, zoom: 1 }); }}
      className="ch--imdb ch--plain"
    >
      <div className="imdb-section">
        <div className="imdb-section__inner">
          <a className="imdb-section__badge rv rv--fade" data-at={0}
            href={c.href} target="_blank" rel="noreferrer">
            <b className="credit-line__badge">{c.badge}</b>
            <span className="imdb__kicker">{c.kicker}</span>
          </a>

          <Lines lines={[c.headline]} className="title title--lg imdb-section__hed" at={0} />

          <p className="body rv rv--fade" data-at={0} style={{ '--d': '180ms' } as CSSProperties}>
            {c.sub}
          </p>

          <div className="imdb-section__card rv rv--fade" data-at={0}
            style={{ '--d': '280ms' } as CSSProperties}>
            <span className="imdb-section__role">{c.credit.role}</span>
            <span className="imdb-section__title">{c.credit.title}</span>
            <span className="imdb-section__meta">{c.credit.type} · {c.credit.year}</span>
          </div>

          <a className="work-cta rv rv--fade" data-at={0}
            href={c.href} target="_blank" rel="noreferrer"
            style={{ '--d': '380ms' } as CSSProperties}>
            {c.cta} <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Poster — right side */}
        <div className="imdb-section__poster rv rv--fade" data-at={0} style={{ '--d': '200ms' } as CSSProperties}>
          <img src="/images/dr-d-show-poster.webp" alt="The Mr. D Show poster" loading="lazy" decoding="async" />
        </div>
      </div>
    </Chapter>
  );
}



function Cut() {
  const c = story.cut;
  const root = useRef<HTMLDivElement>(null);
  const runtime = useRef<HTMLSpanElement>(null);
  const ghost = useRef<HTMLSpanElement>(null);
  const last = useRef(-1);

  const cuts = c.sentence.map((w, i) => ({ ...w, i })).filter((w) => !('k' in w && w.k));
  // Strike left to right, then lift them all out at once.
  const order = new Map(cuts.map((w, n) => [w.i, n]));

  // Measure each token so it collapses from its real width to zero.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () =>
      el.querySelectorAll<HTMLElement>('.tok').forEach((t) => {
        t.style.maxWidth = 'none';
        t.style.setProperty('--w', `${t.scrollWidth + 1}px`);
        t.style.maxWidth = '';
      });
    measure();
    document.fonts?.ready.then(measure).catch(() => undefined);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <Chapter
      name={c.chapter}
      length={2.6}
      drive={(p, l, el) => {
        // Still a normal page: the film window stays closed until the work.
        direct({ shot: 1, win: 0 });
        const cutP = range(l, 0.1, 0.62);
        if (Math.abs(cutP - last.current) < 0.002) return;
        last.current = cutP;
        const n = cuts.length;
        // Words and their timeline clips share data-i, so they cut together.
        el.querySelectorAll<HTMLElement>('.tok, .clip').forEach((t) => {
          const o = order.get(Number(t.dataset.i));
          if (o === undefined) {
            t.classList.toggle('is-kept', cutP >= 1);
            return;
          }
          t.classList.toggle('is-mark', range(cutP, 0, 0.7) * n > o);
          t.classList.toggle('is-gone', cutP > 0.82);
        });
        const secs = pad2(cutP > 0.82 ? c.runtime.to : c.runtime.from);
        if (runtime.current) runtime.current.textContent = `00:${secs}`;
        if (ghost.current) ghost.current.textContent = `00:${secs}`;
        // Playhead sweeps the strip while the razor works, then parks at the end.
        setVar(el, '--ph', range(cutP, 0, 0.72));
        el.classList.toggle('is-final', cutP >= 1);
        // Feel the razor: a tick per struck word, a firmer cut when they lift out.
        hapticOnChange('cut-strike', Math.floor(range(cutP, 0, 0.7) * n), Haptic.tick);
        hapticOnChange('cut-lift', cutP > 0.82 ? 1 : -1, Haptic.cut);
      }}
      className="ch--cut ch--plain"
    >
      <div className="frame frame--bl cut">
        <div className="cut__top rv rv--fade" data-at={0}>
          <span className="kicker">
            <span className="dot dot--live" /> {c.kicker}
          </span>
          <span className="cut__runtime">
            <span className="cut__runtime-k">{c.runtime.label}</span>
            <span ref={runtime}>00:{pad2(c.runtime.from)}</span>
          </span>
        </div>
        <div ref={root} className="cut__sentence rv rv--fade" data-at={0}>
          <p aria-label="Cut to what matters.">
            {c.sentence.map((w, i) => (
              <span key={i} className="tok" data-i={i} aria-hidden="true">
                {w.t}
              </span>
            ))}
          </p>
        </div>
        {/* The edit itself: one clip per word on a timeline, cut in sync. */}
        <div className="tl rv rv--fade" data-at={0} style={{ '--d': '200ms' } as CSSProperties} aria-hidden="true">
          <div className="tl__ruler">
            {Array.from({ length: 7 }, (_, k) => (
              <span key={k}>00:{pad2(k * 5)}</span>
            ))}
          </div>
          <div className="tl__track">
            {c.sentence.map((w, i) =>
              w.t.trim().length > 1 || 'k' in w ? (
                <span
                  key={i}
                  className="clip"
                  data-i={i}
                  style={{ '--g': Math.max(2, w.t.trim().length), backgroundImage: `url(${shotSrc(CLIP_SHOTS[i % CLIP_SHOTS.length])})` } as CSSProperties}
                >
                  <em>{w.t.replace(/[^A-Za-z’']/g, '') || '·'}</em>
                </span>
              ) : null,
            )}
            <span className="tl__ph" />
          </div>
          <div className="tl__audio">
            {Array.from({ length: 64 }, (_, k) => (
              <span key={k} style={{ '--h': `${(0.25 + Math.abs(Math.sin(k * 1.7) * Math.cos(k * 0.6))).toFixed(2)}` } as CSSProperties} />
            ))}
          </div>
        </div>
        <p className="body rv rv--fade" data-at={0.66}>
          {c.after}
        </p>
      </div>
      {/* Atmosphere: a giant runtime behind the edit, and the monitor glow. */}
      <span className="cut__ghost" ref={ghost} aria-hidden="true">
        00:{pad2(c.runtime.from)}
      </span>
    </Chapter>
  );
}

/** Frames used as clip thumbnails on the timeline. */
const CLIP_SHOTS = [2, 3, 5, 7, 8, 9, 11, 12, 14, 4, 10, 13];

/* ======================================================================
   3 · Scale: hard-cut montage, then hold
   ====================================================================== */

function Scale() {
  const c = story.scale;
  const n = c.reel.length;
  const [film, setFilm] = useState<PlayerFilm | null>(null);
  return (
    <Chapter
      id="product"
      name={c.chapter}
      length={3.2}
      drive={(p, l, el) => {
        const montage = l < 0.58;
        const t = range(l, 0.02, 0.58);
        const beat = t < 0.55 ? (t / 0.55) * n : n + ((t - 0.55) / 0.45) * n;
        const i = Math.min(2 * n - 1, Math.floor(beat)) % n;
        if (l <= 0) direct({ shot: c.reel[0].shot, dim: 0.5, win: smooth(range(p, 0.05, window.innerHeight / el.offsetHeight)) });
        else if (montage) direct({ shot: c.reel[i].shot, cut: 1, dim: 0.66, zoom: 1.05 + (beat % 1) * 0.05, warp: 0.08 });
        // The hold is the kiosk film itself, so it gets a little more dim behind the title.
        else direct({ shot: c.hold.shot, dim: lerp(0.38, 0.56, range(l, 0.68, 0.82)), zoom: lerp(1.0, 1.1, range(l, 0.58, 1)), warp: 0.06 });
        showItem(el, montage && l > 0 ? i : -1, true);
        el.classList.toggle('is-hold', !montage);
        hapticOnChange('scale-open', range(p, 0.05, window.innerHeight / el.offsetHeight) > 0.5 ? 1 : -1, Haptic.rise);
        hapticOnChange('scale-hold', montage ? -1 : 1, Haptic.land);
        hapticOnChange('scale-cut', montage && l > 0 ? Math.floor(beat) : -1, Haptic.cut);
      }}
      className="ch--scale"
    >
      <ol className="scale__reel">
        {c.reel.map((r, i) => (
          <li key={r.title} className="scale__cut" data-item={i}>
            <span className="scale__title">{r.title}</span>
            <span className="scale__note">{r.note}</span>
          </li>
        ))}
      </ol>
      <div className="frame frame--bl scale__hold">
        <p className="kicker rv rv--fade" data-at={0.6}>
          {c.hold.note}
        </p>
        <Lines lines={[c.hold.title]} className="title title--xl" at={0.6} />
        <p className="lead rv rv--fade" data-at={0.74}>
          {c.after}
        </p>
        {/* The loop behind the title is the film itself: one tap plays all of it, with sound. */}
        <button
          type="button"
          className="scale__watch rv rv--fade"
          data-at={0.78}
          onClick={() => {
            buzz(Haptic.step, { gesture: true });
            setFilm(c.watch);
          }}
        >
          <span className="scale__watch-i" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6 4l12 6-12 6V4z" />
            </svg>
          </span>
          {c.watch.label}
          <span className="scale__watch-rt">{c.watch.runtime}</span>
        </button>
      </div>
      <Player film={film} onClose={() => setFilm(null)} />
    </Chapter>
  );
}

/* ======================================================================
   Player: a full film or reel with sound, in a modal over the page. The
   Drive iframe only exists while it is open, so closing stops playback.
   Used by the corporate wall and the reels.
   ====================================================================== */

type PlayerFilm = { drive: string; title: string; tag: string; client?: string; runtime?: string; portrait?: boolean; href?: string };

function Player({ film, onClose }: { film: PlayerFilm | null; onClose: () => void }) {
  const l = story.player;
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (film && !d.open) {
      d.showModal();
      pauseScroll(true);
    }
    if (!film && d.open) d.close();
  }, [film]);

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={film ? `${film.title}, ${film.tag}` : l.label}
      onClose={() => {
        pauseScroll(false);
        onClose();
      }}
      onClick={(e) => {
        // A click on the backdrop (the dialog box itself) closes it.
        if (e.target === e.currentTarget) onClose();
      }}
      data-lenis-prevent
    >
      {film ? (
        <div className={`player__screen${film.portrait ? ' is-portrait' : ''}`}>
          <div className="player__frame">
            <iframe
              src={`https://drive.google.com/file/d/${film.drive}/preview`}
              title={`${film.title}, ${film.tag}`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="player__bar">
            <div className="player__info">
              <span className="player__tag">{film.runtime ? `${film.tag} · ${film.runtime}` : film.tag}</span>
              <span className="player__title">{film.title}</span>
              {film.client ? <span className="player__client">{film.client}</span> : null}
            </div>
            <div className="player__links">
              {film.href ? (
                <Link href={film.href} onClick={onClose}>
                  {l.caseStudy} <span aria-hidden="true">→</span>
                </Link>
              ) : null}
              <a href={`https://drive.google.com/file/d/${film.drive}/view`} target="_blank" rel="noreferrer">
                {l.openDrive} <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className="player__close" onClick={onClose}>
                {l.close} <span aria-hidden="true">✕</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

/** Line icons for the reel viewer, 24px grid. */
function Ico({ children, filled = false }: { children: ReactNode; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/* ======================================================================
   3.2 · Corporate: the commercial side, so a recruiter sees it on the
   home page. Each pillar lists real projects, linked to their case study.
   ====================================================================== */

type CorpFilm = (typeof story.corporate.films)[number];

function Corporate() {
  const c = story.corporate;
  const wall = useRef<HTMLDivElement>(null);
  const [film, setFilm] = useState<CorpFilm | null>(null);

  // The loops play only while the wall is on screen. They stay on the poster
  // under reduced motion or Save-Data, and start on hover there instead.
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    const vids = [...el.querySelectorAll<HTMLVideoElement>('video')];
    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    el.classList.toggle('is-still', still);
    if (still) return;
    const load = (v: HTMLVideoElement) => {
      if (!v.src && v.dataset.src) v.src = v.dataset.src;
    };
    const io = new IntersectionObserver(
      ([e]) =>
        vids.forEach((v) => {
          if (e.isIntersecting) {
            load(v);
            v.muted = true;
            v.play().catch(() => undefined);
          } else v.pause();
        }),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hoverPlay = (v: HTMLVideoElement | null) => {
    if (!v || !wall.current?.classList.contains('is-still')) return;
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    v.play().catch(() => undefined);
  };
  const hoverStop = (v: HTMLVideoElement | null) => {
    if (v && wall.current?.classList.contains('is-still')) v.pause();
  };

  const tile = (f: CorpFilm, i: number) => (
    <button
      key={f.asset}
      type="button"
      className={`corp__tile corp__tile--${f.area}${f.portrait ? ' is-portrait' : ''} rv rv--fade`}
      data-at={0}
      style={{ '--d': `${200 + i * 60}ms` } as CSSProperties}
      onClick={() => {
        buzz(Haptic.step, { gesture: true });
        setFilm(f);
      }}
      onMouseEnter={(e) => hoverPlay(e.currentTarget.querySelector('video'))}
      onMouseLeave={(e) => hoverStop(e.currentTarget.querySelector('video'))}
      aria-label={`${c.watch}: ${f.title}, ${f.tag}, ${f.runtime}`}
    >
      <video
        className="corp__vid"
        data-src={`/corporate/${f.asset}.mp4`}
        poster={`/corporate/${f.asset}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="corp__shade" aria-hidden="true" />
      <span className="corp__meta">
        <span className="corp__tag">{f.tag}</span>
        <span className="corp__title">{f.title}</span>
        <span className="corp__client">{f.client}</span>
      </span>
      <span className="corp__play" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor"><path d="M6 4l12 6-12 6V4z" /></svg>
        <span className="corp__watch">{c.watch}</span>
        <span className="corp__rt">{f.runtime}</span>
      </span>
    </button>
  );

  return (
    <Chapter
      name={c.chapter}
      length={1}
      drive={(_p, _l) => { direct({ shot: 4, win: 0, dim: 0, zoom: 1 }); }}
      className="ch--corp ch--plain"
    >
      <div className="corp">
        <header className="corp__head">
          <div className="corp__intro">
            <span className="kicker rv rv--fade" data-at={0}>{c.kicker}</span>
            <Lines lines={[c.headline]} className="title title--lg corp__hed" at={0} />
            <p className="corp__role rv rv--fade" data-at={0} style={{ '--d': '220ms' } as CSSProperties}>
              {c.role}
            </p>
          </div>
          <div className="corp__aside rv rv--fade" data-at={0} style={{ '--d': '160ms' } as CSSProperties}>
            <p className="corp__sub">{c.sub}</p>
            <div className="corp__foot">
              <a className="work-cta" href={c.hire.href}>
                {c.hire.label} <span aria-hidden="true">↗</span>
              </a>
              <Link className="corp__more" href={c.more.href}>
                {c.more.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="corp__hint">
              <span className="dot dot--live" /> {c.hint}
            </p>
          </div>
        </header>

        <div className="corp__wall" ref={wall}>
          {c.films.slice(0, 1).map((f) => tile(f, 0))}
          <div className="corp__rest">{c.films.slice(1).map((f, i) => tile(f, i + 1))}</div>
        </div>

        <Player film={film} onClose={() => setFilm(null)} />

      </div>
    </Chapter>
  );
}

/** The part of the chapter's pinned scroll the reels use. */
const REEL_IN = 0.03;
const REEL_OUT = 0.97;

/* ======================================================================
   3.3 · Reels, scrolled like Instagram. One reel fills the phone; scrolling
   the page swipes up to the next, which starts from its first frame. Sound
   is off until the visitor asks for it, then stays on from reel to reel.
   ====================================================================== */

function Reels() {
  const c = story.reels;
  const n = c.items.length;
  const phone = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement | null>(null);
  const vids = useRef<HTMLVideoElement[]>([]);
  const at = useRef(-1);
  const sound = useRef(false);
  const seen = useRef(false);
  const still = useRef(false);
  const [cur, setCur] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<number[]>([]);
  const [flash, setFlash] = useState(0);
  const [film, setFilm] = useState<PlayerFilm | null>(null);

  // Play the reel on screen from its first frame; keep its neighbours loaded.
  const play = (i: number) => {
    vids.current.forEach((v, k) => {
      if (Math.abs(k - i) <= 1 && !v.src && v.dataset.src) v.src = v.dataset.src;
      if (k !== i || !seen.current || still.current) {
        if (!v.paused) v.pause();
        return;
      }
      if (!v.paused) return;
      v.currentTime = 0;
      v.muted = !sound.current;
      v.play().catch((err: unknown) => {
        // Scrolled on before it started (AbortError): leave it paused.
        if ((err as DOMException)?.name !== 'NotAllowedError' || at.current !== k) return;
        // Sound before any tap is refused on some browsers: carry on muted.
        sound.current = false;
        setMuted(true);
        v.muted = true;
        v.play().catch(() => undefined);
      });
    });
  };

  // Reels only play while the phone is on screen. Under reduced motion or
  // Save-Data they wait on their poster until Sound is pressed.
  useEffect(() => {
    const el = phone.current;
    if (!el) return;
    vids.current = [...el.querySelectorAll<HTMLVideoElement>('.ig__vid')];
    still.current =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const io = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        if (e.isIntersecting) play(Math.max(0, at.current));
        else vids.current.forEach((v) => v.pause());
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      vids.current.forEach((v) => v.pause());
    };
    // `play` only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSound = () => {
    const on = !sound.current;
    sound.current = on;
    setMuted(!on);
    setFlash((f) => f + 1);
    buzz(Haptic.tick, { gesture: true });
    const v = vids.current[Math.max(0, at.current)];
    if (!v) return;
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    v.muted = !on;
    if (v.paused) v.play().catch(() => undefined);
  };

  const like = () => {
    const i = Math.max(0, at.current);
    setLiked((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]));
    buzz(Haptic.success, { gesture: true });
  };

  const openFull = () => {
    const r = c.items[Math.max(0, at.current)];
    vids.current.forEach((v) => v.pause());
    setFilm({ drive: r.drive, title: r.title, tag: r.sub, runtime: r.runtime, portrait: r.portrait });
    buzz(Haptic.step, { gesture: true });
  };

  // Scroll the page to a reel: the middle of its hold on the track.
  const goTo = (i: number) => {
    const el = section.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const local = REEL_IN + (REEL_OUT - REEL_IN) * ((i + 0.3) / n);
    scrollToTarget(el.getBoundingClientRect().top + window.scrollY + span * local);
    buzz(Haptic.step, { gesture: true });
  };

  const isLiked = liked.includes(cur);

  return (
    <Chapter
      name={c.chapter}
      length={1 + n * 0.62}
      drive={(_p, l, el) => {
        section.current = el;
        direct({ shot: 8, win: 0, dim: 0, zoom: 1 });
        const s = steps(range(l, REEL_IN, REEL_OUT), n, 0.38);
        setVar(el, '--reel', s.value);
        if (s.index !== at.current) {
          at.current = s.index;
          showItem(el, s.index, true);
          play(s.index);
          setCur(s.index);
          hapticOnChange('reels', s.index, Haptic.step);
        }
        const v = vids.current[s.index];
        setVar(el, '--rt', v && v.duration ? v.currentTime / v.duration : 0, 3);
      }}
      className="ch--reels ch--plain"
    >
      <div className="ig">
        <div className="ig__ambient" aria-hidden="true">
          {c.items.map((r, i) => (
            <span key={r.asset} data-item={i} style={{ backgroundImage: `url(/reels/${r.asset}.jpg)` }} />
          ))}
        </div>

        <div className="ig__copy">
          <p className="kicker rv rv--fade" data-at={0}>
            {c.kicker}
          </p>
          <Lines lines={c.title} className="title title--lg ig__hed" at={0} />
          <p className="body ig__sub rv rv--fade" data-at={0} style={{ '--d': '160ms' } as CSSProperties}>
            {c.sub}
          </p>
          <ol className="ig__list rv rv--fade" data-at={0} style={{ '--d': '260ms' } as CSSProperties}>
            {c.items.map((r, i) => (
              <li key={r.asset} className="ig__row" data-item={i}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === cur ? 'true' : undefined}>
                  <span className="ig__n">{pad2(i + 1)}</span>
                  <span className="ig__rt">{r.title}</span>
                  <span className="ig__rs">{r.sub}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="ig__phone" ref={phone} role="region" aria-label={c.label}>
          <div className="ig__track">
            {c.items.map((r, i) => (
              <article key={r.asset} className="ig__reel" data-item={i} style={{ '--i': i } as CSSProperties} aria-hidden={i !== cur}>
                <video
                  className="ig__vid"
                  data-src={`/reels/${r.asset}.mp4`}
                  poster={`/reels/${r.asset}.jpg`}
                  muted
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  onClick={toggleSound}
                />
                <span className="ig__shade" aria-hidden="true" />
                <div className="ig__cap">
                  <div className="ig__who">
                    <span className="ig__avatar" aria-hidden="true">MV</span>
                    <a className="ig__handle" href={c.profile} target="_blank" rel="noreferrer" tabIndex={i === cur ? 0 : -1}>
                      {c.handle}
                    </a>
                    <a className="ig__follow" href={c.profile} target="_blank" rel="noreferrer" tabIndex={i === cur ? 0 : -1}>
                      {c.follow}
                    </a>
                  </div>
                  <p className="ig__text">
                    <b>{r.title}</b> · {r.sub}. {c.editedBy}
                  </p>
                  <p className="ig__audio">
                    <Ico>
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </Ico>
                    <span>
                      {c.audio} · {r.title}
                    </span>
                  </p>
                </div>
                <span className="ig__bar" aria-hidden="true">
                  <i />
                </span>
              </article>
            ))}
          </div>

          <div className="ig__top" aria-hidden="true">
            <span className="ig__brand">Reels</span>
            <span className="ig__kick">{c.short}</span>
            <span className="ig__count">
              {pad2(cur + 1)} / {pad2(n)}
            </span>
          </div>

          <div className="ig__rail">
            <button type="button" className={`ig__act ig__act--like${isLiked ? ' is-on' : ''}`} onClick={like} aria-pressed={isLiked} aria-label={c.like}>
              <Ico filled={isLiked}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </Ico>
              <span>{c.like}</span>
            </button>
            <button type="button" className={`ig__act${muted ? '' : ' is-on'}`} onClick={toggleSound} aria-pressed={!muted} aria-label={c.soundOn}>
              <Ico>
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                {muted ? (
                  <>
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </>
                ) : (
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                )}
              </Ico>
              <span>{muted ? c.soundOn : c.soundOff}</span>
            </button>
            <button type="button" className="ig__act" onClick={openFull} aria-label={`${c.full}: ${c.items[cur].title}`}>
              <Ico>
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </Ico>
              <span>{c.full}</span>
            </button>
            <span className="ig__disc" aria-hidden="true">
              MV
            </span>
          </div>

          {flash ? (
            <span key={flash} className="ig__flash" aria-hidden="true">
              <Ico>
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                {muted ? (
                  <>
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                  </>
                ) : (
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                )}
              </Ico>
            </span>
          ) : null}
        </div>

        <aside className="ig__side">
          <span className="ig__big" aria-hidden="true">
            {pad2(cur + 1)}
          </span>
          <span className="ig__of" aria-hidden="true">
            / {pad2(n)}
          </span>
          <span className="ig__hint" aria-hidden="true">
            {c.hint} <span className="ig__arrow">↓</span>
          </span>
          <a className="ig__ig" href={c.profile} target="_blank" rel="noreferrer">
            {c.followLong} <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>

      <Player
        film={film}
        onClose={() => {
          setFilm(null);
          play(Math.max(0, at.current));
        }}
      />
    </Chapter>
  );
}

/* ======================================================================
   4 · Circle: spinning ring with year/place/line stops
   ====================================================================== */

const RING = [8, 9, 12, 16, 11, 14, 8, 9, 12, 16, 11, 14, 9, 8];

function Circle() {
  const c = story.circle;
  const n = c.stops.length;

  return (
    <Chapter
      name={c.chapter}
      length={3.5}
      drive={(p, l, el) => {
        const s = steps(range(l, 0.06, 0.84), n, 0.35);
        // After the Screen chapter's last title card: a straight cut to the ring's
        // frame as it scrolls in, instead of a run of dissolves through the frames between.
        const enter = range(p, 0.05, window.innerHeight / el.offsetHeight);
        direct({ shot: 8, cut: enter < 1 ? 1 : 0, focus: 0.75, warp: 0.35, dim: 0.72, zoom: 1.06 });
        setVar(el, '--spin', l * 200 - 20, 2);
        setVar(el, '--grow', smooth(s.value / (n - 1)));
        showItem(el, s.index, l > 0.02);
        showSteps(el, l > 0.02 ? s.index + 1 : 0);
        hapticOnChange('circle', l > 0.02 ? s.index : -1, Haptic.step);
        el.classList.toggle('is-out', l > 0.88);
      }}
      className="ch--circle"
    >
      <div className="ring" aria-hidden="true">
        <div className="ring__plane">
          <div className="ring__spin">
            {RING.map((shot, i) => (
              <span
                key={i}
                className="ring__card"
                data-step={Math.min(n, Math.floor(i / 3.5) + 1)}
                style={{ '--a': `${(i / RING.length) * 360}deg`, backgroundImage: `url(${shotSrc(shot)})` } as CSSProperties}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="circle__intro rv rv--fade" data-at={0} data-out={0.88}>
        {c.intro}
      </p>

      {/* The audience is the line you read; the year and the work sit with it. */}
      <ol className="circle__stops">
        {c.stops.map((s, i) => (
          <li key={i} className="circle__stop" data-item={i}>
            <span className="circle__year">{s.year}</span>
            <span className="circle__place">
              <span className="ln"><span>{s.place}</span></span>
            </span>
            <span className="circle__line">{s.line}</span>
          </li>
        ))}
      </ol>

      <div className="frame frame--center circle__outro">
        <Lines lines={[c.outro]} className="title title--lg" at={0.92} />
      </div>
    </Chapter>
  );
}

/* ======================================================================
   6 · Cross: Australia
   ====================================================================== */

function useClock(tz: string) {
  const time = useRef<HTMLSpanElement>(null);
  const off = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const offFmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' });
    const update = () => {
      const now = new Date();
      if (time.current) time.current.textContent = fmt.format(now);
      if (off.current) off.current.textContent = offFmt.formatToParts(now).find((x) => x.type === 'timeZoneName')?.value ?? '';
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [tz]);
  return { time, off };
}

const ARC = 'M 40 150 C 300 -40, 700 -40, 960 150';

function Cross() {
  const c = story.cross;
  const a = useClock(c.from.tz);
  const b = useClock(c.to.tz);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  return (
    <Chapter
      name={c.chapter}
      length={3}
      drive={(p, l, el) => {
        direct({ shot: enterShot(el, p, 9, 10), warp: 0.22, dim: lerp(0.45, 0.74, range(l, 0.3, 0.46)), zoom: lerp(1.0, 1.12, l) });
        const d = smooth(range(l, 0.04, 0.3));
        // Touchdown in Melbourne.
        hapticOnChange('cross', d >= 0.999 ? 1 : -1, Haptic.land);
        setVar(el, '--draw', d);
        if (path.current && dot.current) {
          const pt = path.current.getPointAtLength(path.current.getTotalLength() * d);
          dot.current.setAttribute('cx', pt.x.toFixed(1));
          dot.current.setAttribute('cy', pt.y.toFixed(1));
        }
      }}
      className="ch--cross"
    >
      <div className="cross">
        <p className="kicker rv rv--fade" data-at={0}>
          {c.kicker}
        </p>
        <div className="cross__route rv rv--fade" data-at={0} data-out={0.4}>
          <div className="clock">
            <span className="clock__city">{c.from.city}</span>
            <span className="clock__time" ref={a.time}>
              --:--:--
            </span>
            <span className="clock__tz" ref={a.off} />
          </div>
          <svg className="cross__arc" viewBox="0 0 1000 170" preserveAspectRatio="none" aria-hidden="true">
            <path d={ARC} className="cross__arc-bg" />
            <path ref={path} d={ARC} className="cross__arc-fg" pathLength={1} />
            <circle ref={dot} r="5" cx="40" cy="150" className="cross__dot" />
          </svg>
          <div className="clock clock--to">
            <span className="clock__city">{c.to.city}</span>
            <span className="clock__time" ref={b.time}>
              --:--:--
            </span>
            <span className="clock__tz" ref={b.off} />
          </div>
          <span className="cross__distance">{c.distance}</span>
        </div>

        {/* Two clients lead at headline size; everyone else shares one row of equals. */}
        <div className="cross__wall">
          <Lines lines={c.title} className="title title--lg cross__hed" at={0.42} />
          <p className="cross__lead rv rv--fade" data-at={0.46}>
            {c.lead}
          </p>
          <ul className="cross__feat">
            {c.featured.map((f, i) => (
              <li key={f.name} className="rv rv--fade" data-at={0.5 + i * 0.03}>
                <span className="cross__name">{f.name}</span>
                <span className="cross__note">{f.note}</span>
              </li>
            ))}
          </ul>
          <div className="cross__also rv rv--fade" data-at={0.58}>
            <span className="cross__also-k">{c.also.label}</span>
            <ul>
              {c.also.items.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Chapter>
  );
}

/* ======================================================================
   7 · Culture (Stage): the playbill
   ====================================================================== */

function Stage() {
  const c = story.stage;
  const n = c.bill.length;
  const act = useRef<HTMLSpanElement>(null);
  const shown = useRef(-1);
  return (
    <Chapter
      name={c.chapter}
      length={4}
      drive={(p, l, el) => {
        const pos = range(l, 0.24, 0.96) * (n - 1);
        const active = Math.round(pos);
        const intro = l < 0.22;
        // The programme's act counter follows the row in the light.
        if (active !== shown.current && act.current) {
          shown.current = active;
          act.current.textContent = `${pad2(active + 1)} / ${pad2(n)}`;
        }
        el.classList.toggle('is-bill', l >= 0.23);
        // After the reels (a normal page): the film window opens as the section
        // scrolls in, on a straight cut to the stage frame.
        const enter = range(p, 0.05, window.innerHeight / el.offsetHeight);
        direct({
          shot: intro ? 11 : c.bill[active].shot,
          cut: enter < 1 ? 1 : 0,
          win: smooth(enter),
          pulse: 1,
          warp: intro ? 0.55 : 0.3,
          dim: intro ? 0.7 : 0.66,
          zoom: 1.06,
          focus: intro ? 0.35 : 0.15,
        });
        setVar(el, '--pos', pos, 3);
        showItem(el, active, l >= 0.23);
        hapticOnChange('stage', l >= 0.23 ? active : -1, Haptic.tick);
      }}
      className="ch--stage"
    >
      {/* The section's name, hollow and huge behind the playbill. */}
      <span className="stage__ghost" aria-hidden="true">
        {c.ghost}
      </span>
      <p className="kicker stage__kicker rv rv--fade" data-at={0}>
        {c.kicker}
      </p>
      <p className="stage__act rv rv--fade" data-at={0.23} aria-hidden="true">
        <span className="stage__act-k">{c.act}</span>
        <span ref={act}>01 / {pad2(n)}</span>
      </p>
      <div className="frame frame--center stage__verse">
        <Lines lines={c.headline} as="h2" className="verse verse--stage" at={0} out={0.21} />
      </div>
      <div className="bill rv rv--fade" data-at={0.23}>
        <ol className="bill__list">
          {c.bill.map((b, i) => (
            <li key={b.title} className="bill__row" data-item={i}>
              <span className="bill__title">{b.title}</span>
              <span className="bill__meta">
                <span>{b.who}</span>
                {b.role ? <span className="bill__role">{b.role}</span> : null}
                {b.year ? <span className="bill__year">{b.year}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="eq" aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} style={{ '--i': i, '--d': `${(0.45 + ((i * 37) % 11) / 14).toFixed(2)}s` } as CSSProperties} />
        ))}
      </div>
    </Chapter>
  );
}

/* ======================================================================
   7.5 · Folders: every category of work, as glass tiles.
   Same aesthetic as /work — the WebGL stage previews each category
   image on hover, so the visitor gets a feel for each world before clicking.
   ====================================================================== */

function Folders() {
  const c = story.folders;
  const root = useRef<HTMLDivElement>(null);

  // Pick one representative project image per category for stage previews
  const catShots = useMemo(() => {
    return categories
      .filter(cat => cat.id !== 'all')
      .map(cat => {
        const proj = projects.find(p => p.cats.includes(cat.id as Category));
        return proj?.image ?? storyShots[0];
      });
  }, []);

  const preview = (shot: string | null) => {
    if (!shot) {
      Object.assign(director, { dim: 0.82, focus: 0.5 });
    } else {
      const idx = catShots.indexOf(shot);
      Object.assign(director, { shot: Math.max(0, idx), dim: 0.55, focus: 0.1, warp: 0.06, burn: 0 });
    }
  };

  return (
    <Chapter
      name={c.chapter}
      length={1}
      drive={(_p, _l) => { direct({ shot: 11, win: 0, dim: 0, zoom: 1 }); }}
      className="ch--folders ch--plain"
    >
      <div className="folders-section" ref={root}>
        <header className="folders-section__head">
          <span className="kicker">{c.kicker}</span>
          <h2 className="folders-section__hed">{c.headline}</h2>
          <p className="folders-section__sub">{c.sub}</p>
        </header>

        <ul className="folders-shelf" aria-label="Work categories">
          {categories.filter(cat => cat.id !== 'all' && cat.id !== 'testimonial').map((cat, n) => {
            const inside = projects.filter(p => p.cats.includes(cat.id as Category));
            const imgs = inside.slice(0, 3).map(p => p.image);
            const shot = imgs[0] ?? null;
            return (
              <li key={cat.id} className="folders-shelf__item" style={{ '--n': n } as CSSProperties}>
                <Link
                  href={`/work?c=${cat.id}`}
                  className="tile"
                  onMouseEnter={() => preview(shot)}
                  onMouseLeave={() => preview(null)}
                  onFocus={() => preview(shot)}
                  onBlur={() => preview(null)}
                  onClick={() => buzz(Haptic.step, { gesture: true })}
                >
                  <span className="tile__tab" aria-hidden="true" />
                  <span className="tile__peek" aria-hidden="true">
                    {imgs.map((img, k) => (
                      <img key={k} src={img} alt="" loading="lazy" decoding="async" style={{ '--k': k } as CSSProperties} />
                    ))}
                  </span>
                  <span className="tile__body">
                    <span className="tile__n">{String(inside.length).padStart(2, '0')}</span>
                    <span className="tile__name">{cat.label}</span>
                    <span className="tile__note">{cat.note}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="folders-section__foot">
          <Link href={c.cta.href} className="work-cta">
            {c.cta.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </Chapter>
  );
}

/* ======================================================================
   8 · Moin: out of the film.
   ====================================================================== */

function Self() {
  const c = story.self;
  return (
    <Chapter
      name={c.chapter}
      length={1.6}
      drive={(p, _l, el) => {
        const closing = range(p, 0.05, window.innerHeight / el.offsetHeight);
        direct({ shot: 14, dim: 0.6, win: 1 - smooth(closing) });
        hapticOnChange('exit', closing > 0.5 ? 1 : -1, Haptic.fall);
      }}
      className="ch--self ch--plain"
    >
      <div className="plain plain--self">
        <figure className="plain__frame plain__frame--portrait rv rv--fade" data-at={0}>
          <img src={shotSrc(15)} alt="Portrait of Moin Vahora" loading="lazy" />
          <figcaption>
            <span>Moin Vahora</span>
            <span>Ahmedabad</span>
          </figcaption>
        </figure>
        <div className="self__lead">
          <p className="kicker rv rv--fade" data-at={0} style={{ '--d': '120ms' } as CSSProperties}>
            {c.over}
          </p>
          <Lines lines={c.title} className="title title--lg" at={0} />
          <p className="body rv rv--fade" data-at={0} style={{ '--d': '300ms' } as CSSProperties}>
            {c.line}
          </p>
          <ol className="self__titles">
            {c.titles.map((t, i) => (
              <li key={t.role} className="rv rv--fade" data-at={0} style={{ '--d': `${420 + i * 90}ms` } as CSSProperties}>
                <span className="titles__role">{t.role}</span>
                <span className="titles__org">{t.org}</span>
              </li>
            ))}
          </ol>
          <dl className="facts">
            {c.facts.map((f, i) => (
              <div key={f.k} className="facts__row rv rv--fade" data-at={0} style={{ '--d': `${700 + i * 80}ms` } as CSSProperties}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Chapter>
  );
}

/* ======================================================================
   9 · Contact: a normal page.
   ====================================================================== */

function End() {
  const c = story.end;
  return (
    <Chapter id="end" name={c.chapter} length={1} drive={() => direct({ shot: 16, win: 0 })} className="ch--end ch--plain">
      <div className="end-section">

        {/* Top: big name + line */}
        <div className="end-section__top">
          <Lines lines={c.name} className="title title--name end-section__name" at={0} />
          <p className="end-section__line rv rv--fade" data-at={0} style={{ '--d': '200ms' } as CSSProperties}>
            {c.line}
          </p>
        </div>

        {/* Middle: email large */}
        <a className="end-section__email rv rv--fade" data-at={0} href={c.links[0].href}
          style={{ '--d': '300ms' } as CSSProperties}>
          {c.links[0].href.replace('mailto:', '')}
        </a>

        {/* Bottom: links row + footer */}
        <div className="end-section__bottom">
          <ul className="end-section__links">
            {c.links.slice(1).map((link, i) => (
              <li key={link.label} className="rv rv--fade" data-at={0} style={{ '--d': `${380 + i * 55}ms` } as CSSProperties}>
                <a href={link.href} {...ext(link.href)}>
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="end-section__right">
            <Link className="work-cta rv rv--fade" data-at={0} href={c.work.href}
              style={{ '--d': '600ms' } as CSSProperties}>
              {c.work.label} <span aria-hidden="true">→</span>
            </Link>
            <p className="end-section__copy">{c.footer}</p>
          </div>
        </div>

      </div>
    </Chapter>
  );
}

export function Story() {
  return (
    <>
      <Hero />
      <Imdb />
      <Cut />
      <Why />
      <Scale />
      <Corporate />
      <Social />
      <Reels />
      <Stage />
      <Screen />
      <Circle />
      <Cross />
      <Self />
      <End />
    </>
  );
}
