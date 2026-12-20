import React, { useEffect, useState } from 'react';

const GREEN = '#217522';
const MINT = '#1D9E75';

// Full-screen modal for an app project. Tabs: Documentation (default), Screenshots, Live demo.
// Tabs with nothing to show are hidden. `renderDemo` returns the live demo for the app.
export default function AppModal({ app, onClose, assetUrl, renderDemo }) {
  const [tab, setTab] = useState('docs');
  const [lightbox, setLightbox] = useState(null);
  const [closeHover, setCloseHover] = useState(false);

  const hasShots = app.screenshots && app.screenshots.length > 0;
  const hasDemo = Boolean(app.demo) && Boolean(renderDemo);

  const tabs = [
    { id: 'docs', label: 'Documentation' },
    ...(hasShots ? [{ id: 'shots', label: `Screenshots (${app.screenshots.length})` }] : []),
    ...(hasDemo ? [{ id: 'demo', label: 'Live demo' }] : []),
  ];

  useEffect(() => {
    setTab('docs');
    setLightbox(null);
  }, [app.id]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, onClose]);

  const isDemo = tab === 'demo' && app.demo === 'iframe';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${app.title} project`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgba(3, 3, 3, 0.97)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        overflowY: isDemo ? 'hidden' : 'auto',
        animation: 'titanicFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        flexDirection: 'column',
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

      {/* Header + tabs */}
      <div style={{ maxWidth: 1100, width: '100%', margin: '0 auto', padding: '28px 16px 0' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: GREEN, fontWeight: 700 }}>
          {app.tag}
        </p>
        <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 300, letterSpacing: '0.04em', margin: '6px 0 18px', color: '#fff' }}>
          {app.title}
        </h2>
        <div role="tablist" style={{ display: 'flex', gap: 4, borderBottom: '1px solid rgba(255,255,255,0.1)', overflowX: 'auto' }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '10px 16px',
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                background: 'none',
                border: 'none',
                borderBottom: `2px solid ${tab === t.id ? MINT : 'transparent'}`,
                color: tab === t.id ? '#fff' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                marginBottom: -1,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      {tab === 'docs' && (
        <div style={{ maxWidth: 1100, width: '100%', margin: '0 auto', padding: '28px 16px 64px', color: '#d4d4d4' }}>
          <p style={{ fontSize: 15, lineHeight: 1.75, fontWeight: 300, maxWidth: 760 }}>{app.summary}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '20px 0 8px' }}>
            {app.stack.map((s) => (
              <span
                key={s}
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  padding: '3px 10px',
                  border: '1px solid rgba(29,158,117,0.35)',
                  color: MINT,
                  borderRadius: 4,
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {app.sections.map((s) => (
            <section key={s.heading} style={{ marginTop: 36, maxWidth: 760 }}>
              <h3 style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#fff', opacity: 0.85, marginBottom: 12 }}>
                {s.heading}
              </h3>
              {s.body && <p style={{ fontSize: 14, lineHeight: 1.75, fontWeight: 300 }}>{s.body}</p>}
              {s.bullets && (
                <ul style={{ margin: '8px 0 0', paddingLeft: 18, listStyle: 'disc', fontSize: 14, lineHeight: 1.75, fontWeight: 300 }}>
                  {s.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: 6 }}>{b}</li>
                  ))}
                </ul>
              )}
              {s.table && (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10, fontSize: 13 }}>
                  <tbody>
                    {s.table.map(([k, v]) => (
                      <tr key={k} style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <td style={{ padding: '8px 12px 8px 0', color: MINT, whiteSpace: 'nowrap', verticalAlign: 'top', fontFamily: 'monospace' }}>{k}</td>
                        <td style={{ padding: '8px 0', fontWeight: 300 }}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          ))}
        </div>
      )}

      {tab === 'shots' && (
        <div
          style={{
            maxWidth: 1100,
            width: '100%',
            margin: '0 auto',
            padding: '28px 16px 64px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 18,
          }}
        >
          {app.screenshots.map((s) => (
            <figure key={s.src} style={{ margin: 0 }}>
              <button
                onClick={() => setLightbox(s)}
                aria-label={`Enlarge: ${s.caption}`}
                style={{ padding: 0, border: '1px solid rgba(255,255,255,0.1)', background: '#0b0b0b', cursor: 'zoom-in', display: 'block', width: '100%', borderRadius: 8, overflow: 'hidden' }}
              >
                <img src={assetUrl(s.src)} alt={s.caption} loading="lazy" style={{ width: '100%', display: 'block' }} />
              </button>
              <figcaption style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 8, letterSpacing: '0.1em' }}>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {tab === 'demo' && app.demo === 'iframe' && (
        <iframe
          title={`${app.title} demo`}
          src={renderDemo(app.id)}
          style={{ flex: 1, width: '100%', border: 0, display: 'block', minHeight: 0 }}
        />
      )}

      {tab === 'demo' && app.demo === 'component' && (
        <div style={{ maxWidth: 1100, width: '100%', margin: '0 auto', padding: '20px 16px 56px' }}>
          {renderDemo(app.id)}
        </div>
      )}

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,0,0,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, cursor: 'zoom-out' }}
        >
          <img src={assetUrl(lightbox.src)} alt={lightbox.caption} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        </div>
      )}
    </div>
  );
}
