import { Award, GitBranch, Mic, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type Achievement } from '../data/portfolioData';

function getBadgeIcon(badge: Achievement['badge']) {
  switch (badge) {
    case 'Award':
      return <Trophy size={20} color="#fbbf24" />;
    case 'Open Source':
      return <GitBranch size={20} color="#22d3ee" />;
    case 'Speaking':
      return <Mic size={20} color="#f472b6" />;
    case 'Certification':
      return <ShieldCheck size={20} color="#34d399" />;
  }
}

export function AchievementsSection() {
  return (
    <section id="achievements" style={{ paddingBlock: '5rem' }}>
      <div className="container">
        <div className="reveal-on-scroll" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: '#22d3ee',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            04 / Achievements
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
              marginTop: '0.5rem',
            }}
          >
            Recognition &amp; Milestones
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="glass-card glass-card-lift reveal-on-scroll"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  '--mouse-x',
                  `${e.clientX - rect.left}px`
                );
                e.currentTarget.style.setProperty(
                  '--mouse-y',
                  `${e.clientY - rect.top}px`
                );
              }}
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.15rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      padding: '0.55rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {getBadgeIcon(item.badge)}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: '#a5b4fc',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '9999px',
                      background: 'rgba(99, 102, 241, 0.14)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                    }}
                  >
                    {item.metric}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.4rem' }}>
                  {item.title}
                </h3>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.92rem',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.9rem',
                  borderTop: '1px solid var(--border)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Award size={14} color="#22d3ee" />
                  {item.issuer}
                </span>
                <span>{item.year}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
