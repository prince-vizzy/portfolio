import React, { useEffect, useState } from 'react';

const GREEN = '#217522';
const MINT = '#1D9E75';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Full-screen case study for an app project: summary header, then the problem, approach,
// features, key decisions and outcome. A row of jump links lets a reader skip ahead.
export default function AppModal({ app, onClose }) {
  const [closeHover, setCloseHover] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const jump = (heading) => {
    const el = document.getElementById(`${app.id}-${slug(heading)}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${app.title} case study`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgba(3, 3, 3, 0.97)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        overflowY: 'auto',
        animation: 'titanicFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <button
        onClick={onClose}
        onMouseEnter={() => setCloseHover(true)}
        onMouseLeave={() => setCloseHover(false)}
        aria-label={`Close ${app.title}`}
        style={{
          position: 'fixed',
          top: 20,
          right: 24,
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: closeHover ? 'rgba(232,72,85,0.15)' : 'rgba(255,255,255,0.07)',
          border: `1px solid ${closeHover ? 'rgba(232,72,85,0.5)' : 'rgba(255,255,255,0.14)'}`,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 60,
          transform: closeHover ? 'rotate(90deg) scale(1.1)' : 'none',
          transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.25s ease',
          padding: 0,
          fontSize: 0,
        }}
      >
        {[45, -45].map((deg) => (
          <span
            key={deg}
            style={{
              position: 'absolute',
              width: 13,
              height: 1.5,
              background: closeHover ? '#E84855' : 'rgba(255,255,255,0.65)',
              borderRadius: 2,
              transform: `rotate(${deg}deg)`,
            }}
          />
        ))}
      </button>

      <article style={{ maxWidth: 860, margin: '0 auto', padding: '28px 16px 80px', color: '#d4d4d4' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: GREEN, fontWeight: 700 }}>
          {app.tag}
        </p>
        <h2 style={{ fontSize: 'clamp(26px, 4.5vw, 44px)', fontWeight: 300, letterSpacing: '0.04em', margin: '6px 0 22px', color: '#fff' }}>
          {app.title}
        </h2>

        {app.repo && (
          <a
            href={app.repo}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-block', margin: '-8px 0 18px', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: MINT, textDecoration: 'none', borderBottom: `1px solid ${MINT}` }}
          >
            View source on GitHub ↗
          </a>
        )}

        {/* Summary header */}
        <dl
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '14px 24px',
            margin: 0,
            padding: '18px 0',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {app.facts.map(([k, v]) => (
            <div key={k}>
              <dt style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: MINT, marginBottom: 4 }}>{k}</dt>
              <dd style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#e5e5e5' }}>{v}</dd>
            </div>
          ))}
        </dl>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '18px 0 0' }}>
          {app.stack.map((s) => (
            <span
              key={s}
              style={{ fontFamily: 'monospace', fontSize: 11, padding: '3px 10px', border: '1px solid rgba(29,158,117,0.35)', color: MINT, borderRadius: 4 }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Jump links */}
        <nav aria-label="Sections" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', margin: '22px 0 0' }}>
          {app.sections.map((s) => (
            <button
              key={s.heading}
              onClick={() => jump(s.heading)}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}
            >
              {s.heading}
            </button>
          ))}
        </nav>

        {app.sections.map((s) => (
          <section key={s.heading} id={`${app.id}-${slug(s.heading)}`} style={{ marginTop: 44, scrollMarginTop: 20 }}>
            <h3 style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#fff', opacity: 0.9, marginBottom: 14 }}>
              {s.heading}
            </h3>
            {s.body && <p style={{ fontSize: 15, lineHeight: 1.8, fontWeight: 300, margin: 0 }}>{s.body}</p>}
            {s.bullets && (
              <ul style={{ margin: '4px 0 0', paddingLeft: 18, listStyle: 'disc', fontSize: 14.5, lineHeight: 1.75, fontWeight: 300 }}>
                {s.bullets.map((b, i) =>
                  typeof b === 'string' ? (
                    <li key={i} style={{ marginBottom: 10 }}>{b}</li>
                  ) : (
                    <li key={i} style={{ marginBottom: 10 }}>
                      <strong style={{ color: '#fff', fontWeight: 500 }}>{/[.:]$/.test(b.t) ? b.t : `${b.t}:`}</strong> {b.d}
                    </li>
                  )
                )}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
