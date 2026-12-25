'use client';

import Link from 'next/link';
import { useRef, useState, type CSSProperties } from 'react';
import { direct, range, smooth, steps } from '@/lib/director';
import { Chapter, setVar, showItem } from '@/components/film/kit';
import { Haptic, buzz, hapticOnChange } from '@/lib/haptics';
import { story } from '@content/story';

const pad2 = (n: number) => String(n).padStart(2, '0');

/** The frame the Culture chapter ends on, which this chapter holds while the film window closes. */
const LAST_STAGE_SHOT = story.stage.bill[story.stage.bill.length - 1].shot;

/**
 * Screen: the fiction and music work, a web series and a song, shown one at
 * a time in a widescreen frame like a monitor on set: thirds, slate data and
 * a slow push. The film window closes as it arrives, so the frame reads as
 * its own screen; scrolling cuts from one title to the next.
 */
export function Screen() {
  const c = story.screen;
  const n = c.items.length;
  const at = useRef(-1);
  const [cur, setCur] = useState(0);

  return (
    <Chapter
      name={c.chapter}
      length={2.2}
      drive={(p, l, el) => {
        // Hold the Culture chapter's last frame and look while the window closes behind it.
        const closing = range(p, 0.05, window.innerHeight / el.offsetHeight);
        direct({ shot: LAST_STAGE_SHOT, pulse: 1, warp: 0.3, dim: 0.66, zoom: 1.06, focus: 0.15, win: 1 - smooth(closing) });
        const s = steps(range(l, 0.08, 0.92), n, 0.3);
        setVar(el, '--scene', s.value, 3);
        if (s.index !== at.current) {
          at.current = s.index;
          showItem(el, s.index, true);
          setCur(s.index);
          hapticOnChange('screen', s.index, Haptic.cut);
        }
      }}
      className="ch--screen ch--plain"
    >
      <div className="scr">
        <header className="scr__head rv rv--fade" data-at={0}>
          <p className="kicker">{c.kicker}</p>
          <span className="scr__count" aria-hidden="true">
            {pad2(cur + 1)} / {pad2(n)}
          </span>
        </header>

        <div className="scr__frame rv rv--fade" data-at={0} style={{ '--d': '120ms' } as CSSProperties} aria-hidden="true">
          {c.items.map((it, i) => (
            <figure key={it.title} className="scr__shot" data-item={i}>
              <span className="scr__img" style={{ backgroundImage: `url(${it.img})` }} />
              <figcaption className="scr__slate">
                SC {pad2(i + 1)} · {it.tag}
                {it.year ? ` · ${it.year}` : ''}
              </figcaption>
            </figure>
          ))}
          <span className="scr__guides" />
          <span className="scr__vf scr__vf--tl" />
          <span className="scr__vf scr__vf--tr" />
          <span className="scr__vf scr__vf--bl" />
          <span className="scr__vf scr__vf--br" />
          <span className="scr__ratio">{c.ratio}</span>
        </div>

        <ol className="scr__credits rv rv--fade" data-at={0} style={{ '--d': '220ms' } as CSSProperties}>
          {c.items.map((it, i) => (
            <li key={it.title} className="scr__credit" data-item={i} aria-current={i === cur ? 'true' : undefined}>
              <span className="scr__title">{it.title}</span>
              <span className="scr__line">{it.line}</span>
              <span className="scr__meta">
                <span className="scr__with">{it.with}</span>
                <span className="scr__role">{it.role}</span>
                <Link href={it.href} tabIndex={i === cur ? 0 : -1} onClick={() => buzz(Haptic.tick, { gesture: true })}>
                  {c.caseStudy} <span aria-hidden="true">→</span>
                </Link>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Chapter>
  );
}
