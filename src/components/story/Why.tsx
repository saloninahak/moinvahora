'use client';

import Link from 'next/link';
import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { direct, range } from '@/lib/director';
import { Chapter, showItem } from '@/components/film/kit';
import { scrollToTarget } from '@/lib/lenis';
import { Haptic, buzz, hapticOnChange } from '@/lib/haptics';
import { story } from '@content/story';

const pad2 = (n: number) => String(n).padStart(2, '0');

/** How far into the Product chapter "See the work" lands: on the kiosk film, past the montage. */
const HOLD_AT = 0.8;

/** The beats, in local scroll progress. */
const OPEN_OUT = 0.1; //  the assumption fades as the roll starts
const ROLL = [0.08, 0.8] as const; // the credits cross the screen
const CLOSE = 0.82; //  the sentence returns
const MARK = 0.86; //   the razor strikes "just"
const LIFT = 0.89; //   ...and lifts it out
const ANSWER = 0.91; // the answer lands
const END = 0.94; //    the studio card and the way down

/** Rows of padding before and after the list, so it rolls in from below and out past the top. */
const LEAD_IN = 3.5;

/**
 * Credits. "He's just a video editor." Then an end-credits roll on black,
 * the way a film ends: every role is a real credit and every name is his.
 * When the sentence comes back, the razor from the Cut chapter strikes
 * "just" and lifts it out, and the answer lands under it.
 */
export function Why() {
  const c = story.why;
  const n = c.credits.length;
  const sentence = useRef<HTMLParagraphElement>(null);
  const jab = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const row = useRef(-2);

  // Measure each word so the cut one collapses from its real width to zero, as in Cut.
  useEffect(() => {
    const el = sentence.current;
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

  // Lenis glides through the montage and stops on the kiosk film. Without
  // JS the link still jumps to the top of the Product chapter.
  const seeWork = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.querySelector<HTMLElement>(c.cta.href);
    if (!el) return;
    e.preventDefault();
    buzz(Haptic.step, { gesture: true });
    const span = Math.max(0, el.offsetHeight - window.innerHeight);
    scrollToTarget(el.getBoundingClientRect().top + window.scrollY + span * HOLD_AT);
  };

  return (
    <Chapter
      name={c.chapter}
      length={4.4}
      drive={(_p, l, el) => {
        // Black, like the end of a film: the film window stays shut.
        direct({ shot: 2, win: 0 });

        // The row at the reading line, as a float: below the screen, through every credit, past the top.
        const pos = -LEAD_IN + range(l, ROLL[0], ROLL[1]) * (n - 1 + LEAD_IN * 2);
        el.style.setProperty('--pos', pos.toFixed(3));
        const i = l > ROLL[0] && pos > -0.5 && pos < n - 0.5 ? Math.round(pos) : -1;
        if (i !== row.current) {
          row.current = i;
          showItem(el, i, i >= 0);
          if (count.current && i >= 0) count.current.textContent = `${pad2(i + 1)} / ${pad2(n)}`;
        }
        hapticOnChange('why-credit', i, Haptic.tick);

        // The edit: strike, then lift. The answer lands a beat later.
        jab.current?.classList.toggle('is-mark', l >= MARK);
        jab.current?.classList.toggle('is-gone', l >= LIFT);
        el.classList.toggle('is-cut', l >= LIFT);
        hapticOnChange('why-cut', l >= LIFT ? 1 : -1, Haptic.cut);
        hapticOnChange('why-answer', l >= ANSWER ? 1 : -1, Haptic.land);
      }}
      className="ch--why ch--plain"
    >
      <div className="cr">
        <span className="cr__grain" aria-hidden="true" />

        {/* 1 · The assumption, alone on black. */}
        <div className="cr__open">
          <p className="kicker rv rv--fade" data-at={0} data-out={OPEN_OUT}>
            {c.kicker}
          </p>
          <p className="rv cr__say" data-at={0} data-out={OPEN_OUT}>
            <span className="ln">
              <span>{c.say.map((s) => s.t).join('')}</span>
            </span>
          </p>
        </div>

        {/* 2 · The roll. */}
        <header className="cr__top rv rv--fade" data-at={ROLL[0] + 0.02} data-out={ROLL[1]} aria-hidden="true">
          <span className="kicker">{c.label}</span>
          <span className="cr__count" ref={count}>
            01 / {pad2(n)}
          </span>
        </header>
        <div className="cr__roll rv rv--fade" data-at={ROLL[0]} data-out={ROLL[1] + 0.015} style={{ '--n': n } as CSSProperties}>
          <ol className="cr__list" aria-label={c.label}>
            {c.credits.map((cr, k) => (
              <li key={cr.role} className="cr__row" data-item={k}>
                <span className="cr__role">
                  <b>{cr.role}</b>
                  <small>{cr.on}</small>
                </span>
                <span className="cr__name">{c.name}</span>
              </li>
            ))}
          </ol>
          <span className="cr__tick cr__tick--l" aria-hidden="true" />
          <span className="cr__tick cr__tick--r" aria-hidden="true" />
        </div>

        {/* 3 · The edit. */}
        <div className="cr__close">
          {/* Faded in rather than risen like a line: the words keep their final width,
              so each one can be measured and the cut one collapses cleanly, as in Cut. */}
          <p ref={sentence} className="cr__say cr__say--close rv rv--fade" data-at={CLOSE} aria-label={c.say.filter((s) => !('cut' in s)).map((s) => s.t).join('')}>
            {c.say.map((s, k) => (
              <span key={k} ref={'cut' in s ? jab : undefined} className="tok" aria-hidden="true">
                {s.t}
              </span>
            ))}
          </p>
          <p className="rv cr__answer" data-at={ANSWER}>
            <span className="ln">
              <span>{c.answer}</span>
            </span>
          </p>
          <div className="cr__end rv rv--fade" data-at={END}>
            <span className="cr__seal" aria-hidden="true">
              <b>{c.seal.mark}</b>
              <span>{c.seal.line}</span>
            </span>
            <div className="cr__foot">
              <a className="work-cta" href={c.cta.href} onClick={seeWork}>
                {c.cta.label} <span aria-hidden="true">↓</span>
              </a>
              <Link className="cr__more" href={c.more.href} onClick={() => buzz(Haptic.tick, { gesture: true })}>
                {c.more.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
