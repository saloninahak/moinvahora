'use client';

import Link from 'next/link';
import type { CSSProperties, MouseEvent } from 'react';
import { direct } from '@/lib/director';
import { Chapter } from '@/components/film/kit';
import { scrollToTarget } from '@/lib/lenis';
import { Haptic, buzz } from '@/lib/haptics';
import { story } from '@content/story';

/** How far into the Product chapter "See the work" lands: on the kiosk film, past the montage. */
const HOLD_AT = 0.8;

/**
 * Why: the question a visitor has right after the news desk ("he started as
 * a video editor, can he run a brand?"). The edit answers it the way an
 * editor would: an ember cut strikes "Just" out of the label. Then the
 * reasons, the path from editor to lead, and a way down to the work.
 */
export function Why() {
  const c = story.why;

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
    <Chapter name={c.chapter} length={1.2} drive={() => direct({ shot: 2, win: 0 })} className="ch--why ch--plain">
      <div className="why">
        <header className="why__head">
          <p className="kicker rv rv--fade" data-at={0}>
            {c.kicker}
          </p>
          <h2 className="rv title title--lg why__hed" data-at={0}>
            <span className="ln">
              <span>
                <s className="why__jab">{c.jab}</s>
                {c.rest}
              </span>
            </span>
          </h2>
          <p className="lead why__lead rv rv--fade" data-at={0} style={{ '--d': '260ms' } as CSSProperties}>
            {c.lead}
          </p>
        </header>

        <ol className="why__points">
          {c.points.map((pt, i) => (
            <li key={pt.k} className="why__point rv rv--fade" data-at={0} style={{ '--d': `${380 + i * 90}ms` } as CSSProperties}>
              <span className="why__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="why__k">{pt.k}</span>
              <span className="why__v">{pt.v}</span>
            </li>
          ))}
        </ol>

        <div className="why__path rv rv--fade" data-at={0} style={{ '--d': '660ms' } as CSSProperties}>
          <p className="why__path-k">{c.pathLabel}</p>
          <ol className="why__steps">
            {c.path.map((s) => (
              <li key={s.y + s.role} className={`why__step${s.lead ? ' is-lead' : ''}`}>
                <span className="why__y">{s.y}</span>
                <span className="why__role">{s.role}</span>
                <span className="why__org">{s.org}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="why__foot rv rv--fade" data-at={0} style={{ '--d': '780ms' } as CSSProperties}>
          <a className="work-cta" href={c.cta.href} onClick={seeWork}>
            {c.cta.label} <span aria-hidden="true">↓</span>
          </a>
          <Link className="why__more" href={c.more.href} onClick={() => buzz(Haptic.tick, { gesture: true })}>
            {c.more.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </Chapter>
  );
}
