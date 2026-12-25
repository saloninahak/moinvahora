'use client';

import Link from 'next/link';
import { useRef, type CSSProperties } from 'react';
import { direct, lerp, range, smooth } from '@/lib/director';
import { Chapter, showItem } from '@/components/film/kit';
import { Haptic, buzz, hapticOnChange } from '@/lib/haptics';
import { story } from '@content/story';

const pad2 = (n: number) => String(n).padStart(2, '0');
const tap = () => buzz(Haptic.tick, { gesture: true });

/** The part of the chapter the playhead runs over (local progress); the night holds after it. */
const PLAY = [0.05, 0.86] as const;
/** Where the night starts, in season progress (the ruler's last segment). */
const NIGHT = 0.9;

type Nodes = { clips: HTMLElement[]; posts: HTMLElement[]; tracks: HTMLElement[]; flag: HTMLElement | null; brief: HTMLElement | null };

/** Grid tiles by kind; countdown tiles count down in the order they post. */
const kind = (label: string) => label.toLowerCase().replace(/[^a-z]+/g, '-');

/**
 * Social: the season. The editor's own tool, a timeline, at the length of
 * a brand: one Rangtaali season, laid out track by track as its case study
 * describes it. Scrolling plays it. The track under the playhead lights,
 * the program monitor shows what he makes there (the brief, the identity,
 * the script, the grid, the copy) and at the night the film opens on the
 * event itself.
 */
export function Social() {
  const c = story.social;
  const np = c.pillars.length;
  const nodes = useRef<Nodes | null>(null);
  const was = useRef({ stop: -2, phase: -2, chars: -1 });

  const countdowns = c.grid.filter((g) => g === 'Countdown').length;
  let seen = 0;
  const glyph = (g: string) => {
    if (g === 'Countdown') return String(countdowns - seen++);
    if (g === 'Static') return 'Aa';
    if (g === 'Last call') return '!';
    if (g === 'Event night') return '\u2726';
    return '';
  };
  const bars = c.script.lines.reduce((sum, ln) => sum + ln.w.length, 0);
  let bar = 0;

  return (
    <Chapter
      name={c.chapter}
      length={4.2}
      drive={(_p, l, el) => {
        const q = (nodes.current ??= {
          clips: [...el.querySelectorAll<HTMLElement>('.tlx__clip')],
          posts: [...el.querySelectorAll<HTMLElement>('.tlx__post')],
          tracks: [...el.querySelectorAll<HTMLElement>('.tlx__track[data-track]')],
          flag: el.querySelector<HTMLElement>('.tlx__flag'),
          brief: el.querySelector<HTMLElement>('.mon__type'),
        });
        const play = range(l, PLAY[0], PLAY[1]);
        const night = smooth(range(play, NIGHT, 1));

        // Shut while he plans; at the night the window opens on the event.
        direct({ shot: c.night.shot, win: night, dim: lerp(0.72, 0.5, night), zoom: lerp(1.14, 1.03, night), warp: 0.07, focus: lerp(0.6, 0, night) });
        el.style.setProperty('--play', play.toFixed(4));

        // The stop: which part of the job the playhead is in (np = the night).
        const stop = play >= NIGHT ? np : Math.max(0, c.pillars.findIndex((pl) => play < pl.at[1]));
        if (stop !== was.current.stop) {
          was.current.stop = stop;
          showItem(el, stop, true);
          el.classList.toggle('is-night', stop === np);
          const track = stop < np ? c.pillars[stop].track : '';
          q.tracks.forEach((t) => t.classList.toggle('is-on', t.dataset.track === track));
        }
        hapticOnChange('social-stop', stop, stop === np ? Haptic.land : Haptic.step);

        // The ruler phase under the playhead, written on its flag.
        const phase = Math.max(0, c.phases.findIndex((ph) => play < ph[2]));
        if (phase !== was.current.phase && q.flag) {
          was.current.phase = phase;
          q.flag.textContent = c.phases[phase][0];
        }

        // Clips light while the playhead crosses them and stay played after.
        for (const k of q.clips) {
          const a = Number(k.dataset.a);
          const b = Number(k.dataset.b);
          k.classList.toggle('is-live', play >= a && play < b);
          k.classList.toggle('is-done', play >= b);
        }
        for (const k of q.posts) k.classList.toggle('is-done', play >= Number(k.dataset.a));
        hapticOnChange('social-post', q.posts.filter((k) => k.classList.contains('is-done')).length, Haptic.tick);

        // Monitor beats. The brief types itself; the identity lands with the Identity phase.
        const line = c.brief.line;
        const chars = Math.round(range(play, 0.012, 0.115) * line.length);
        if (chars !== was.current.chars && q.brief) {
          was.current.chars = chars;
          q.brief.textContent = line.slice(0, chars);
        }
        el.classList.toggle('is-ident', play >= c.phases[1][1]);
        el.style.setProperty('--s-script', range(play, c.pillars[1].at[0] + 0.01, c.pillars[1].at[1] - 0.02).toFixed(3));
        el.style.setProperty('--s-grid', range(play, c.pillars[2].at[0] + 0.01, c.pillars[2].at[1] - 0.02).toFixed(3));
        el.style.setProperty('--s-copy', range(play, c.pillars[3].at[0] + 0.01, c.pillars[3].at[1] - 0.03).toFixed(3));
      }}
      className="ch--social ch--plain"
    >
      <div className="soc">
        <span className="soc__bg" aria-hidden="true" />

        <div className="soc__copy">
          <p className="kicker rv rv--fade" data-at={0}>
            {c.kicker}
          </p>
          <h2 className="rv title soc__hed" data-at={0}>
            {c.title.map((line, i) => (
              <span key={line} className={`ln${i === 0 ? ' soc__was' : ''}`} style={{ '--i': i } as CSSProperties}>
                <span>{line}</span>
              </span>
            ))}
          </h2>
          <p className="soc__sub rv rv--fade" data-at={0} style={{ '--d': '160ms' } as CSSProperties}>
            {c.sub}
          </p>
          <ol className="soc__steps rv rv--fade" data-at={0} style={{ '--d': '260ms' } as CSSProperties}>
            {c.pillars.map((pl, i) => (
              <li key={pl.k} className="soc__step" data-item={i}>
                <span className="soc__n">{pad2(i + 1)}</span>
                <span className="soc__k">{pl.k}</span>
                <span className="soc__v">{pl.v}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* The program monitor: what he makes at the playhead. Decorative; the steps say it in words. */}
        <div className="mon rv rv--fade" data-at={0} style={{ '--d': '200ms' } as CSSProperties} aria-hidden="true">
          <div className="mon__bar">
            <span className="mon__live">
              <i /> {c.monitor}
            </span>
            <span>{c.sequence}</span>
          </div>
          <div className="mon__screen">
            <div className="mon__pane mon__pane--brand" data-item={0}>
              <span className="mon__k">{c.brief.k}</span>
              <p className="mon__brief">
                <span className="mon__type">{c.brief.line}</span>
                <i className="mon__caret" />
              </p>
              <p className="mon__for">{c.brief.for}</p>
              <div className="mon__ident">
                <span className="mon__swatches">
                  {c.brand.palette.map((s, k) => (
                    <span key={s.hex} className="mon__swatch" style={{ '--k': k } as CSSProperties}>
                      <i style={{ background: s.hex }} />
                      <em>{s.k}</em>
                    </span>
                  ))}
                </span>
                <span className="mon__mark">
                  <b>{c.brand.name}</b>
                  <em>{c.brand.note}</em>
                </span>
              </div>
            </div>

            <div className="mon__pane mon__pane--script" data-item={1}>
              <div className="mon__doc" style={{ '--n': bars } as CSSProperties}>
                <div className="mon__doc-head">
                  <span>{c.script.head}</span>
                  <span>{c.script.by}</span>
                </div>
                {c.script.lines.map((ln) => (
                  <div key={ln.k} className="mon__scene">
                    <b>{ln.tc}</b>
                    <em>{ln.k}</em>
                    <span className="mon__bars">
                      {ln.w.map((w, j) => (
                        <i key={j} style={{ '--w': w, '--k': bar++ } as CSSProperties} />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mon__pane mon__pane--grid" data-item={2}>
              <div className="mon__grid" style={{ '--n': c.grid.length } as CSSProperties}>
                {c.grid.map((g, k) => (
                  <span key={k} className={`mon__post mon__post--${kind(g)}`} style={{ '--k': k } as CSSProperties}>
                    <b>{glyph(g)}</b>
                    <em>{g}</em>
                  </span>
                ))}
              </div>
            </div>

            <div className="mon__pane mon__pane--copy" data-item={3}>
              <div className="mon__fields" style={{ '--n': c.copy.length } as CSSProperties}>
                {c.copy.map((f, k) => (
                  <div key={f.k} className="mon__field">
                    <em>{f.k}</em>
                    <i style={{ '--w': f.w, '--k': k } as CSSProperties} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mon__pane mon__pane--night" data-item={np} />
          </div>
          <div className="mon__foot">
            <span className="mon__transport">
              <svg viewBox="0 0 24 12" width="22" height="11" fill="currentColor"><path d="M11 0v12L3 6zM21 0v12l-8-6z" /></svg>
              <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor"><path d="M2 0l10 6-10 6z" /></svg>
              <svg viewBox="0 0 24 12" width="22" height="11" fill="currentColor"><path d="M3 0v12l8-6zM13 0v12l8-6z" /></svg>
            </span>
            <span className="mon__now">
              {c.pillars.map((pl, i) => (
                <span key={pl.k} data-item={i}>
                  {pad2(i + 1)} · {pl.k}
                </span>
              ))}
            </span>
          </div>
        </div>

        {/* The season as an edit: ruler, tracks, the page as the audio track, the playhead. */}
        <div className="tlx rv rv--fade" data-at={0} style={{ '--d': '320ms' } as CSSProperties} aria-hidden="true">
          <div className="tlx__ruler">
            <span className="tlx__head">{c.ruler}</span>
            <span className="tlx__lane">
              {c.phases.map(([k, a, b]) => (
                <span key={k} className="tlx__phase" style={{ '--a': a, '--b': b } as CSSProperties}>
                  {k}
                </span>
              ))}
            </span>
          </div>
          {c.tracks.map((tr) => (
            <div key={tr.id} className={`tlx__track tlx__track--${tr.id}`} data-track={tr.id}>
              <span className="tlx__head">
                <b>{tr.v}</b>
                {tr.k}
              </span>
              <span className="tlx__lane">
                {tr.clips.map(([a, b, t]) => (
                  <span key={`${a}-${t}`} className="tlx__clip" data-a={a} data-b={b} style={{ '--a': a, '--b': b } as CSSProperties}>
                    <em>{t}</em>
                  </span>
                ))}
              </span>
            </div>
          ))}
          <div className="tlx__track tlx__track--page">
            <span className="tlx__head">
              <b>{c.posts.v}</b>
              {c.posts.k}
            </span>
            <span className="tlx__lane">
              {c.posts.at.map((a) => (
                <i key={a} className="tlx__post" data-a={a} style={{ '--a': a } as CSSProperties} />
              ))}
            </span>
          </div>
          <span className="tlx__playhead">
            <b className="tlx__flag">{c.phases[0][0]}</b>
          </span>
        </div>

        {/* The night: the season's payoff, over the film. */}
        <div className="soc__night">
          <p className="kicker">{c.night.kicker}</p>
          <p className="soc__night-t">{c.night.title}</p>
          <p className="soc__night-l">{c.night.line}</p>
          <div className="soc__foot">
            <a className="work-cta" href={c.hire.href} onClick={tap}>
              {c.hire.label} <span aria-hidden="true">↗</span>
            </a>
            <Link className="soc__more" href={c.case.href} onClick={tap}>
              {c.case.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="soc__also">
            <span className="soc__also-k">{c.also.label}</span>
            <ul>
              {c.also.items.map((it) => (
                <li key={it.t}>
                  <Link href={it.href} onClick={tap}>
                    {it.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
