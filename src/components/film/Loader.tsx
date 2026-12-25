'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flags } from '@/lib/timeline';
import { lockScroll } from '@/lib/lenis';
import { Haptic, buzz, needsFirstTap } from '@/lib/haptics';

const SEEN = 'moin.loaded';
const MIN_FIRST = 1900;
const MIN_REPEAT = 600;
const FLIP_MS = 80;

type Frame = { src: string; label: string };

export function Loader({
  frames,
  hero,
  name,
  role,
  tag,
}: {
  frames: readonly Frame[];
  hero: string;
  name: string;
  /** The line under the name, and the three short lines on the right. */
  role: string;
  tag: readonly string[];
}) {
  const [phase, setPhase] = useState<'load' | 'open' | 'gone'>('load');
  const root = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const skip = useRef(false);

  useLayoutEffect(() => {
    try { skip.current = sessionStorage.getItem(SEEN) === '1'; }
    catch { skip.current = false; }
    if (skip.current) { flags.gated = false; setPhase('gone'); }
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || skip.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    flags.gated = true;
    lockScroll(true);

    const imgs = [...el.querySelectorAll<HTMLImageElement>('.loader__img')];
    const heroImg = el.querySelector<HTMLImageElement>('.loader__img--hero');
    const flipFrames = imgs.filter(img => img !== heroImg);
    const min = reduced ? MIN_REPEAT : MIN_FIRST;
    const t0 = performance.now();

    let loaded = 0;
    const total = imgs.length;
    imgs.forEach(img => {
      const done = () => { loaded += 1; };
      if (img.complete && img.naturalWidth) { img.decode().then(done, done); return; }
      img.addEventListener('load', () => img.decode().then(done, done), { once: true });
      img.addEventListener('error', done, { once: true });
    });

    let raf = 0, shown = 0, lastFlip = 0, idx = 0, finished = false;

    const show = (i: number) => {
      flipFrames.forEach((img, k) => img.classList.toggle('is-on', k === i));
      if (labelRef.current) labelRef.current.textContent = frames[i]?.label ?? '';
    };
    show(0);

    const loop = (now: number) => {
      const real = loaded / total;
      const time = Math.min(1, (now - t0) / min);
      const target = Math.min(real, time);
      shown += (target - shown) * 0.16;
      if (target >= 1 && shown > 0.996) shown = 1;

      if (!reduced && now - lastFlip > FLIP_MS && shown < 1) {
        lastFlip = now;
        idx = (idx + 1) % flipFrames.length;
        show(idx);
      }
      if (shown >= 1 && !finished) { finished = true; finish(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    function finish() {
      heroImg?.classList.add('is-on');
      if (labelRef.current) labelRef.current.textContent = '';
      if (needsFirstTap()) {
        el!.classList.add('is-wait');
        const go = () => {
          el!.removeEventListener('pointerup', go);
          el!.classList.remove('is-wait');
          buzz(Haptic.rise, { gesture: true });
          open();
        };
        el!.addEventListener('pointerup', go);
        return;
      }
      open();
    }

    function open() {
      window.setTimeout(() => setPhase('open'), reduced ? 0 : 160);
      try { sessionStorage.setItem(SEEN, '1'); } catch { /* ignore */ }
      window.setTimeout(() => { flags.gated = false; lockScroll(false); }, reduced ? 0 : 420);
      window.setTimeout(() => setPhase('gone'), reduced ? 300 : 1200);
    }

    return () => { cancelAnimationFrame(raf); flags.gated = false; lockScroll(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'gone') return null;

  return (
    <div ref={root} className={`loader loader--cinema${phase === 'open' ? ' is-open' : ''}`} role="status" aria-label="Loading">

      {/* Hero behind the opening window */}
      <div className="loader__frame">
        <img className="loader__img loader__img--hero" src={hero} alt="" decoding="async" fetchPriority="high" />
      </div>

      {/* Three-column layout: name · image · tagline */}
      <div className="loader__cinema" aria-hidden="true">

        {/* Left: name */}
        <div className="loader__cinema-left">
          <span className="loader__cinema-name">{name}</span>
          <span className="loader__cinema-role">{role}</span>
        </div>

        {/* Centre: changing image in a contained frame */}
        <div className="loader__cinema-mid">
          <div className="loader__cinema-box">
            {frames.map((f, i) => (
              <img
                key={f.src + f.label}
                className={`loader__img${i === 0 ? ' is-on' : ''}`}
                src={f.src}
                alt=""
                decoding="async"
                fetchPriority="high"
              />
            ))}
            <span className="loader__cinema-label" ref={labelRef} />
          </div>
        </div>

        {/* Right: tagline */}
        <div className="loader__cinema-right">
          <span className="loader__cinema-tag">
            {tag.map((line, i) => (
              <span key={line}>
                {i > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </span>
        </div>

      </div>

      <div className="loader__tap" aria-hidden="true">
        <i />
        Tap to enter
      </div>
    </div>
  );
}
