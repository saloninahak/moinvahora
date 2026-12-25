'use client';

import Link from 'next/link';
import { useRef, useState, type CSSProperties } from 'react';
import { direct, lerp, range } from '@/lib/director';
import { Chapter, showItem } from '@/components/film/kit';
import { Haptic, buzz, hapticOnChange } from '@/lib/haptics';
import { story } from '@content/story';

/** The beats, in local scroll progress. */
const START = 0.035; //             the leader's "picture start" frame
const LEADER = [0.035, 0.2] as const; // 3, 2, 1
const CARDS = [0.2, 0.6, 1] as const; //  card k runs from CARDS[k] to CARDS[k + 1]

/** The frame the Culture chapter ends on: the leader runs over it, almost black. */
const LAST_STAGE_SHOT = story.stage.bill[story.stage.bill.length - 1].shot;

/**
 * Screen: the screening. A film leader counts down 3, 2, 1 with its sweep,
 * then each work gets an opening title card between letterbox bars: the
 * name tracked wide, glossed like a dictionary entry with the word in Urdu
 * behind it, and a billing block at the foot, as on a film poster. Each
 * card is a hard cut with a flash frame.
 */
export function Screen() {
  const c = story.screen;
  const num = useRef<HTMLSpanElement>(null);
  const flash = useRef<HTMLSpanElement>(null);
  const was = useRef({ card: -2, count: -1 });
  const [cur, setCur] = useState(-1);
  const counts = c.leader.count;

  return (
    <Chapter
      name={c.chapter}
      length={3.4}
      drive={(_p, l, el) => {
        const leader = l < LEADER[1];
        const card: number = leader ? -1 : l < CARDS[1] ? 0 : 1;
        const at = Math.max(0, card);
        const local = leader ? 0 : range(l, CARDS[at], CARDS[at + 1] ?? 1);
        // Hard cuts only: a screening, not a dissolve.
        direct({
          shot: leader ? LAST_STAGE_SHOT : c.items[at].shot,
          cut: 1,
          dim: leader ? 0.95 : 0.6,
          // The frames behind the titles are stand-ins: defocused, they read as light and colour.
          focus: leader ? 1 : 0.55,
          sat: leader ? 0 : 0.85,
          zoom: leader ? 1.12 : lerp(1.1, 1.02, local),
          warp: 0.04,
        });

        // The leader: the sweep runs once per number.
        const x = range(l, LEADER[0], LEADER[1]) * counts.length;
        const k = Math.min(counts.length - 1, Math.floor(x));
        el.style.setProperty('--sweep', leader ? (x - k).toFixed(3) : '1');
        if (k !== was.current.count && num.current) {
          was.current.count = k;
          num.current.textContent = String(counts[k]);
        }
        el.classList.toggle('is-leader', leader);
        el.classList.toggle('is-start', l < START);
        hapticOnChange('screen-count', leader && l >= START ? k : -1, Haptic.tick);

        // A new card: hard cut, one flash frame.
        if (card !== was.current.card) {
          was.current.card = card;
          showItem(el, card, card >= 0);
          setCur(card);
          if (card >= 0 && flash.current) {
            flash.current.classList.remove('is-on');
            void flash.current.offsetWidth;
            flash.current.classList.add('is-on');
          }
        }
        hapticOnChange('screen-card', card, Haptic.cut);
      }}
      className="ch--screen"
    >
      <div className="scr">
        <span className="scr__grain" aria-hidden="true" />
        <span className="scr__bar scr__bar--t" aria-hidden="true" />
        <span className="scr__bar scr__bar--b" aria-hidden="true" />
        <span className="scr__flash" ref={flash} aria-hidden="true" />

        <p className="kicker scr__kicker rv rv--fade" data-at={0}>
          {c.kicker}
        </p>

        {/* The leader. */}
        <div className="scr__leader" aria-hidden="true">
          <span className="scr__cross" />
          <span className="scr__dial">
            <span className="scr__sweep" />
            <span className="scr__ring" />
            <span className="scr__ring scr__ring--in" />
            <span className="scr__num" ref={num}>
              {counts[0]}
            </span>
          </span>
          <span className="scr__start">{c.leader.start}</span>
        </div>

        {/* The title cards. */}
        {c.items.map((it, i) => (
          <article key={it.word} className="scr__card" data-item={i} aria-label={`${it.word}${it.rest ? `: ${it.rest}` : ''}, ${it.tag}`}>
            <span className="scr__script" lang="ur" dir="rtl" aria-hidden="true">
              {it.script}
            </span>
            <div className="scr__title">
              <p className="scr__meta">
                {it.tag} · {it.when}
              </p>
              <h3 className="scr__word" style={{ '--c': (it.word.length - 1) / 2 } as CSSProperties}>
                {[...it.word].map((ch, k) => (
                  <span key={k} style={{ '--k': k } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </h3>
              {it.rest ? <p className="scr__rest">{it.rest}</p> : null}
              <p className="scr__gloss">
                <b>{it.gloss[0]}</b>
                <i>{it.gloss[1]}</i>
                <span>{it.gloss[2]}</span>
              </p>
            </div>
            <dl className="scr__billing">
              {it.credits.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div className="scr__his">
                <dt>{it.role}</dt>
                <dd>{c.name}</dd>
              </div>
            </dl>
            <Link className="scr__case" href={it.href} tabIndex={i === cur ? 0 : -1} onClick={() => buzz(Haptic.tick, { gesture: true })}>
              {c.caseStudy} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </Chapter>
  );
}
