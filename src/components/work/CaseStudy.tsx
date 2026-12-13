'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';
import { director, lerp, range } from '@/lib/director';
import { useReveal } from '@/lib/useReveal';
import { categories, showreelUrl, type Project } from '@content/projects';

const label = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

const DRAFT_PLACEHOLDER = 'Moin\u2019s adding this soon \u2014 check back shortly.';

/**
 * Case study template. Industry-standard structure:
 *   Hero → Meta → Brief → Challenge → Role → Story →
 *   Process → Outcome → Media gallery → Next project
 *
 * Every section has a clear placeholder when content is missing,
 * so Moin knows exactly what to fill in.
 */
export function CaseStudy({ project: p, next }: { project: Project; next: Project }) {
  const root = useRef<HTMLDivElement>(null);
  const nextHover = useRef(false);
  useReveal(root);

  useEffect(() => {
    const drive = () => {
      const vh = window.innerHeight;
      const t = range(window.scrollY, 0, vh * 0.9);
      if (nextHover.current) {
        Object.assign(director, { shot: 1, dim: 0.45, zoom: 1.04, focus: 0 });
        return;
      }
      Object.assign(director, { shot: 0, dim: lerp(0.6, 0.86, t), zoom: lerp(1.08, 1.0, t), focus: lerp(0, 0.6, t), warp: 0.06, burn: 0 });
    };
    gsap.ticker.add(drive);
    return () => gsap.ticker.remove(drive);
  }, []);

  const meta = [
    { k: 'Client', v: p.client },
    { k: 'Year', v: p.year },
    { k: 'Location', v: p.place },
    { k: 'Category', v: p.cats.map(label).join(', ') },
  ].filter((m) => m.v);

  return (
    <article className="case" ref={root}>

      {/* ── Hero ─────────────────────────────────────────── */}
      <header className="case__hero">
        <nav className="case__crumbs rv rv--fade" data-reveal aria-label="Breadcrumb">
          <Link href="/work">All work</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/work?c=${p.cats[0]}`}>{label(p.cats[0])}</Link>
        </nav>
        <h1 className="title title--xl rv case__title" data-reveal>
          <span className="ln"><span>{p.title}</span></span>
        </h1>
        <p className="lead rv rv--fade" data-reveal style={{ '--d': '200ms' } as CSSProperties}>
          {p.summary}
        </p>
        <dl className="case__meta rv rv--fade" data-reveal style={{ '--d': '320ms' } as CSSProperties}>
          {meta.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── Body ─────────────────────────────────────────── */}
      <section className="case__body">

        {/* Sidebar: role */}
        <aside className="case__side">
          <h2 className="kicker">Role</h2>
          <ul className="case__roles">
            {p.role.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </aside>

        <div className="case__main">

          {/* Brief */}
          <div className="case__section rv rv--fade" data-reveal>
            <h2 className="kicker case__section-label">The brief</h2>
            {p.brief ? (
              <p className="case__p case__p--brief">"{p.brief}"</p>
            ) : (
              <p className="case__p case__draft">{DRAFT_PLACEHOLDER}</p>
            )}
          </div>

          {/* Challenge */}
          <div className="case__section rv rv--fade" data-reveal>
            <h2 className="kicker case__section-label">The challenge</h2>
            {p.challenge ? (
              <p className="case__p">{p.challenge}</p>
            ) : (
              <p className="case__p case__draft">{DRAFT_PLACEHOLDER}</p>
            )}
          </div>

          {/* Story */}
          <div className="case__section rv rv--fade" data-reveal>
            <h2 className="kicker case__section-label">The work</h2>
            {p.story.map((s, i) => (
              <p key={i} className="case__p rv rv--fade" data-reveal>{s}</p>
            ))}
          </div>

          {/* Process */}
          {(p.process || !p.draft) && (
            <div className="case__section">
              <h2 className="kicker case__h rv rv--fade" data-reveal>
                How it was made
              </h2>
              {p.process ? (
                <ol className="case__process">
                  {p.process.map((s, i) => (
                    <li key={s.k} className="rv rv--fade" data-reveal>
                      <span className="case__pn">{String(i + 1).padStart(2, '0')}</span>
                      <span className="case__pk">{s.k}</span>
                      <span className="case__pv">{s.v}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ol className="case__process case__draft-block">
                  {['Research & brief', 'Concept', 'Production', 'Post-production', 'Delivery'].map((step, i) => (
                    <li key={step} className="rv rv--fade case__draft-step" data-reveal>
                      <span className="case__pn">{String(i + 1).padStart(2, '0')}</span>
                      <span className="case__pk">{step}</span>
                      <span className="case__pv case__draft">{DRAFT_PLACEHOLDER}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {/* Media gallery */}
          <div className="case__section">
            <h2 className="kicker case__h rv rv--fade" data-reveal>
              Frames & film
            </h2>
            {p.media && p.media.length > 0 ? (
              <div className="case__gallery">
                {p.media.map((item, i) => (
                  <figure key={i} className="case__media-item rv rv--fade" data-reveal>
                    {item.type === 'video' && item.embed ? (
                      <div className="case__video-wrap">
                        <iframe src={item.embed} title={item.caption ?? `Video ${i + 1}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                      </div>
                    ) : item.type === 'video' && item.src ? (
                      <div className="case__video-wrap">
                        <video src={item.src} controls playsInline />
                      </div>
                    ) : item.src ? (
                      <img src={item.src} alt={item.caption ?? p.title} loading="lazy" decoding="async" />
                    ) : item.driveLink ? (
                      <a className="case__media-placeholder" href={item.driveLink} target="_blank" rel="noreferrer">
                        <span className="case__placeholder-icon">▶</span>
                        <span>{item.caption ?? 'Watch on Drive ↗'}</span>
                      </a>
                    ) : null}
                    {item.caption && item.src && <figcaption className="case__media-cap">{item.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="case__gallery">
                <figure className="case__media-item rv rv--fade" data-reveal>
                  <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                </figure>
                {p.driveFolder ? (
                  <a className="case__media-placeholder rv rv--fade" data-reveal href={p.driveFolder} target="_blank" rel="noreferrer">
                    <span className="case__placeholder-icon">▶</span>
                    <span>Watch on Google Drive ↗</span>
                  </a>
                ) : (
                  <div className="case__media-placeholder rv rv--fade" data-reveal>
                    <span className="case__placeholder-icon">▶</span>
                    <span>Attach a video — YouTube, Vimeo, or direct file</span>
                  </div>
                )}
                <div className="case__media-placeholder rv rv--fade" data-reveal>
                  <span className="case__placeholder-icon">⬜</span>
                  <span>Attach an image</span>
                </div>
                <div className="case__media-placeholder rv rv--fade" data-reveal>
                  <span className="case__placeholder-icon">⬜</span>
                  <span>Attach an image</span>
                </div>
              </div>
            )}
          </div>

          {/* Outcome */}
          <div className="case__section rv rv--fade" data-reveal>
            <h2 className="kicker case__section-label">The outcome</h2>
            {p.outcome ? (
              <p className="case__p">{p.outcome}</p>
            ) : (
              <p className="case__p case__draft">{DRAFT_PLACEHOLDER}</p>
            )}
          </div>

          {p.draft && (
            <p className="case__note rv rv--fade" data-reveal>
              Full case study coming soon \u2014 Moin is putting the frames and film together. The work is in the showreel in the meantime.
            </p>
          )}

          <a className="work-cta rv rv--fade" data-reveal href={p.driveFolder ?? showreelUrl} target="_blank" rel="noreferrer">
            {p.driveFolder ? 'Watch the work' : 'Watch the showreel'} <span aria-hidden="true">↗</span>
          </a>

        </div>
      </section>

      {/* ── Next project ─────────────────────────────────── */}
      <Link
        href={`/work/${next.slug}`}
        className="case__next"
        onMouseEnter={() => (nextHover.current = true)}
        onMouseLeave={() => (nextHover.current = false)}
        onFocus={() => (nextHover.current = true)}
        onBlur={() => (nextHover.current = false)}
      >
        <span className="kicker">Next project</span>
        <span className="case__next-title">{next.title}</span>
        <span className="case__next-sum">{next.summary}</span>
      </Link>

    </article>
  );
}
