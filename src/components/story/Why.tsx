'use client';

import Link from 'next/link';
import { useRef, type CSSProperties, type MouseEvent } from 'react';
import { direct, range } from '@/lib/director';
import { Chapter, showItem } from '@/components/film/kit';
import { scrollToTarget } from '@/lib/lenis';
import { Haptic, buzz, hapticOnChange } from '@/lib/haptics';
import { story } from '@content/story';

const pad2 = (n: number) => String(n).padStart(2, '0');

/** How far into the Product chapter "See the work" lands: on the kiosk film, past the montage. */
const HOLD_AT = 0.8;

/** The beats, in local scroll progress. */
const OPEN_OUT = 0.1; // the title card gives way to the roll
const ROLL = [0.08, 0.76] as const; // the credits cross the screen; the last one stops on the reading line
const ROLL_OUT = 0.85; // ...holds there, then the roll gives way
const CLOSE = 0.86; // the last card: one name

/** Rows of padding before and after the list, so it rolls in from below and out past the top. */
const LEAD_IN = 3;

/**
 * Credits. "Idea to brand." Then an end-credits roll on black, read in the
 * order a brand gets made: concept, script, direction, camera, edit, copy,
 * content, social, launch, leadership and, last and brightest, brand
 * building. Each role is the line you read; the work it comes from sits
 * under it. His name appears once, on the last card, where a film puts its own.
 */
export function Why() {
  const c = story.why;
  const n = c.credits.length;
  const count = useRef<HTMLSpanElement>(null);
  const row = useRef(-2);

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
      length={5}
      drive={(_p, l, el) => {
        // Black, like the end of a film: the film window stays shut.
        direct({ shot: 2, win: 0 });

        // The row at the reading line, as a float: from below the screen through every
        // credit, stopping on the last one so brand building is what stays in the light.
        const pos = -LEAD_IN + range(l, ROLL[0], ROLL[1]) * (n - 1 + LEAD_IN);
        el.style.setProperty('--pos', pos.toFixed(3));
        const i = l > ROLL[0] && pos > -0.5 ? Math.round(pos) : -1;
        if (i !== row.current) {
          row.current = i;
          showItem(el, i, i >= 0);
          // From the position itself, so a fast scroll never leaves a stale number.
          if (count.current) count.current.textContent = `${pad2(Math.max(1, i + 1))} / ${pad2(n)}`;
        }
        hapticOnChange('why-credit', i, i === n - 1 ? Haptic.land : Haptic.tick);
        hapticOnChange('why-close', l >= CLOSE ? 1 : -1, Haptic.success);
      }}
      className="ch--why ch--plain"
    >
      <div className="cr">
        <span className="cr__grain" aria-hidden="true" />

        {/* 1 · The title card. */}
        <div className="cr__open">
          <p className="rv cr__title" data-at={0} data-out={OPEN_OUT}>
            <span className="ln">
              <span>{c.open}</span>
            </span>
          </p>
          <p className="cr__sub rv rv--fade" data-at={0} data-out={OPEN_OUT} style={{ '--d': '240ms' } as CSSProperties}>
            {c.openSub}
          </p>
        </div>

        {/* 2 · The roll: the role is the line, the work sits under it. */}
        <header className="cr__top rv rv--fade" data-at={ROLL[0] + 0.02} data-out={ROLL_OUT} aria-hidden="true">
          <span className="kicker">{c.label}</span>
          <span className="cr__count" ref={count}>
            01 / {pad2(n)}
          </span>
        </header>
        <div className="cr__roll rv rv--fade" data-at={ROLL[0]} data-out={ROLL_OUT}>
          <ol className="cr__list" aria-label={c.label}>
            {c.credits.map((cr, k) => (
              <li key={cr.role} className={`cr__row${k === n - 1 ? ' cr__row--last' : ''}`} data-item={k}>
                <span className="cr__role">{cr.role}</span>
                <span className="cr__on">{cr.on}</span>
              </li>
            ))}
          </ol>
          <span className="cr__tick cr__tick--l" aria-hidden="true" />
          <span className="cr__tick cr__tick--r" aria-hidden="true" />
        </div>

        {/* 3 · One name. */}
        <div className="cr__close">
          <p className="rv cr__title cr__title--close" data-at={CLOSE}>
            <span className="ln">
              <span>{c.close}</span>
            </span>
          </p>
          <p className="cr__name rv rv--fade" data-at={CLOSE} style={{ '--d': '420ms' } as CSSProperties}>
            {c.name}
          </p>
          <div className="cr__foot rv rv--fade" data-at={CLOSE} style={{ '--d': '700ms' } as CSSProperties}>
            <a className="work-cta" href={c.cta.href} onClick={seeWork}>
              {c.cta.label} <span aria-hidden="true">↓</span>
            </a>
            <Link className="cr__more" href={c.more.href} onClick={() => buzz(Haptic.tick, { gesture: true })}>
              {c.more.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
