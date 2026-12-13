'use client';

import { useEffect, useRef } from 'react';
import { direct } from '@/lib/director';
import { Chapter } from '@/components/film/kit';
import { story } from '@content/story';

const HOLD_MS = 2600;

export function Hero() {
  const c = story.hero;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = [...el.querySelectorAll<HTMLElement>('.hx__word')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0;

    const show = (n: number) => {
      words.forEach((w, k) => {
        w.classList.toggle('is-on',  k === n);
        w.classList.toggle('is-out', k === (n - 1 + words.length) % words.length && k !== n);
      });
    };
    show(0);
    if (reduced) return;

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible || document.hidden) return;
      at = (at + 1) % words.length;
      show(at);
    }, HOLD_MS);

    return () => {
      window.clearInterval(id);
      window.removeEventListener('pointermove', () => {});
      io.disconnect();
    };
  }, [c.words]);

  const all = c.words.map((w) => w.w.replace('.', '')).join(', ');

  return (
    <Chapter id="top" name={c.chapter} length={1} drive={() => direct({ shot: 0, win: 0 })} className="ch--hero ch--plain">
      <div className="hx hx--center" ref={root}>

        {/* Subtle glow atmosphere */}
        <div className="hx__glows" aria-hidden="true">
          {c.words.map((w, k) => (
            <span key={w.w} className={`hx__glow${k === 0 ? ' is-on' : ''}`}
              style={{ backgroundImage: `url(${w.img})` }} />
          ))}
        </div>

        {/* Centered headline */}
        <div className="hx__center-body">
          <h1 className="hx__title hx__title--center" aria-label={`I build ${all}.`}>
            <span className="hx__lead-center" aria-hidden="true">I build</span>
            <span className="hx__slot hx__slot--center" aria-hidden="true">
              {c.words.map((w, k) => (
                <span key={w.w} className={`hx__word${k === 0 ? ' is-on' : ''}`}>
                  <span className="hx__base">{w.w}</span>
                  <span className="hx__layer" style={{ backgroundImage: `url(${w.img})` }}>
                    {w.w}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <p className="hero__sub hero__sub--center rv rv--fade" data-at={0}>
            {c.sub}
          </p>
        </div>

      </div>
    </Chapter>
  );
}
