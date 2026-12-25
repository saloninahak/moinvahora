'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { direct } from '@/lib/director';
import { Chapter } from '@/components/film/kit';
import { Haptic, buzz } from '@/lib/haptics';
import { story } from '@content/story';

const pad2 = (n: number) => String(n).padStart(2, '0');
const tap = () => buzz(Haptic.tick, { gesture: true });

type Art = (typeof story.social.pillars)[number]['art'];

/** The small artefact on each card: what the work looks like on his desk. Decorative. */
function Artefact({ kind }: { kind: Art }) {
  const c = story.social;
  if (kind === 'brand') {
    return (
      <span className="soc__art soc__art--brand" aria-hidden="true">
        <span className="soc__swatches">
          {c.brand.palette.map((s) => (
            <i key={s.hex} style={{ background: s.hex }} />
          ))}
        </span>
        <span className="soc__mark">{c.brand.name}</span>
        <span className="soc__tagline">{c.brand.note}</span>
      </span>
    );
  }
  if (kind === 'script') {
    return (
      <span className="soc__art soc__art--script" aria-hidden="true">
        {c.script.map((l) => (
          <span key={l.k} className="soc__line">
            <b>{l.tc}</b>
            <em>{l.k}</em>
            <i style={{ '--w': l.w } as CSSProperties} />
          </span>
        ))}
      </span>
    );
  }
  if (kind === 'grid') {
    return (
      <span className="soc__art soc__art--grid" aria-hidden="true">
        {c.grid.map((g, i) => (
          <span key={i} className="soc__tile" style={{ '--c': c.brand.palette[i % 3].hex } as CSSProperties}>
            {g}
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="soc__art soc__art--copy" aria-hidden="true">
      {c.copy.map((l, i) => (
        <span key={l.k} className="soc__line">
          <em>{l.k}</em>
          <i style={{ '--w': l.w } as CSSProperties} className={i === c.copy.length - 1 ? 'is-typing' : undefined} />
        </span>
      ))}
    </span>
  );
}

/**
 * Social: the brand side of the work. The headline moves the eye from the
 * part people already credit him with (the edit) to the job (the brand);
 * four cards show what that means, with Rangtaali as the proof.
 */
export function Social() {
  const c = story.social;
  return (
    <Chapter name={c.chapter} length={1} drive={() => direct({ shot: 8, win: 0, dim: 0, zoom: 1 })} className="ch--social ch--plain">
      <div className="soc">
        <header className="soc__head">
          <div className="soc__intro">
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
          </div>
          <div className="soc__aside rv rv--fade" data-at={0} style={{ '--d': '160ms' } as CSSProperties}>
            <p className="soc__sub">{c.sub}</p>
            <div className="soc__foot">
              <a className="work-cta" href={c.hire.href} onClick={tap}>
                {c.hire.label} <span aria-hidden="true">↗</span>
              </a>
              <Link className="soc__more" href={c.more.href} onClick={tap}>
                {c.more.label} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </header>

        <ol className="soc__board">
          {c.pillars.map((p, i) => (
            <li key={p.k} className={`soc__card soc__card--${p.art} rv rv--fade`} data-at={0} style={{ '--d': `${260 + i * 90}ms` } as CSSProperties}>
              <span className="soc__top">
                <span className="soc__k">{p.k}</span>
                <span className="soc__n">{pad2(i + 1)}</span>
              </span>
              <Artefact kind={p.art} />
              <span className="soc__v">{p.v}</span>
            </li>
          ))}
        </ol>

        <div className="soc__proof rv rv--fade" data-at={0} style={{ '--d': '640ms' } as CSSProperties}>
          <Link className="soc__case" href={c.case.href} onClick={tap}>
            <span className="soc__case-k">{c.case.kicker}</span>
            <span className="soc__case-t">
              {c.case.line}{' '}
              <span className="soc__case-cta">
                {c.case.label} <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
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
