import { useEffect, useState } from 'react';
import { Code2, Globe, Layers, Pause, Play, Zap } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
}

export function BentoAbout() {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" style={{ paddingBlock: '5rem' }}>
      <div className="container">
        <div
          className="reveal-on-scroll"
          style={{ marginBottom: '2.5rem' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: '#22d3ee',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            01 / About &amp; Craft
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
              marginTop: '0.5rem',
            }}
          >
            Engineering meets expressive design
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {/* Card 1: Philosophy (spans 2 columns on wider screens via flex/grid) */}
          <article
            className="glass-card glass-card-lift reveal-on-scroll"
            onMouseMove={handleSpotlightMove}
            style={{
              padding: '2rem',
              gridColumn: 'span 2',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                padding: '0.6rem',
                borderRadius: '0.75rem',
                background: 'rgba(99, 102, 241, 0.15)',
                color: '#a5b4fc',
                marginBottom: '1.25rem',
              }}
            >
              <Code2 size={22} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
              Obsessed with the details users feel
            </h3>
            <p
              style={{
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Over the past 6+ years, I&apos;ve partnered with startups and
              product teams to ship interfaces that balance crisp visual
              hierarchy, 60fps compositor-first motion, and rock-solid
              accessibility. Every micro-interaction should clarify intent—never
              get in the way.
            </p>
          </article>

          {/* Card 2: Location & Live Time */}
          <article
            className="glass-card glass-card-lift reveal-on-scroll"
            onMouseMove={handleSpotlightMove}
            style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  padding: '0.6rem',
                  borderRadius: '0.75rem',
                  background: 'rgba(34, 211, 238, 0.15)',
                  color: '#22d3ee',
                }}
              >
                <Globe size={22} />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: '#34d399',
                }}
              >
                Remote Worldwide
              </span>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '2rem',
                  fontWeight: 600,
                }}
              >
                {timeStr}
              </div>
              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.9rem',
                  margin: '0.25rem 0 0',
                }}
              >
                San Francisco, CA &bull; Async-friendly
              </p>
            </div>
          </article>

          {/* Card 3: Metrics */}
          <article
            className="glass-card glass-card-lift reveal-on-scroll"
            onMouseMove={handleSpotlightMove}
            style={{ padding: '2rem' }}
          >
            <div
              style={{
                display: 'inline-flex',
                padding: '0.6rem',
                borderRadius: '0.75rem',
                background: 'rgba(236, 72, 153, 0.15)',
                color: '#f472b6',
                marginBottom: '1.25rem',
              }}
            >
              <Zap size={22} />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <div>
                <div
                  className="gradient-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                    fontWeight: 700,
                  }}
                >
                  40+
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Shipped Products
                </div>
              </div>
              <div>
                <div
                  className="gradient-text"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                    fontWeight: 700,
                  }}
                >
                  99
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Avg. Lighthouse
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Tech Stack Marquee with Pause/Play Control */}
          <article
            className="glass-card reveal-on-scroll"
            onMouseMove={handleSpotlightMove}
            style={{
              padding: '2rem',
              gridColumn: 'span 2',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Layers size={20} color="#a5b4fc" />
                <h3 style={{ fontSize: '1.15rem' }}>Core Stack &amp; Tools</h3>
              </div>
              <button
                type="button"
                onClick={() => setMarqueePaused((p) => !p)}
                aria-label={
                  marqueePaused
                    ? 'Play technology stack marquee'
                    : 'Pause technology stack marquee'
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  fontSize: '0.78rem',
                }}
              >
                {marqueePaused ? <Play size={13} /> : <Pause size={13} />}
                {marqueePaused ? 'Play' : 'Pause'}
              </button>
            </div>

            <div
              style={{
                overflow: 'hidden',
                maskImage:
                  'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              }}
            >
              <div
                className="marquee-track"
                data-paused={marqueePaused ? 'true' : 'false'}
              >
                {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '9999px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
