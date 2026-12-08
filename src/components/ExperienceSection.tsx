import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" style={{ paddingBlock: '5rem' }}>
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
            03 / Experience
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
              marginTop: '0.5rem',
            }}
          >
            Where I&apos;ve built &amp; led
          </h2>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            paddingLeft: '1.75rem',
            borderLeft: '1px solid var(--border-strong)',
          }}
        >
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="glass-card reveal-on-scroll"
              style={{
                padding: '1.75rem',
                position: 'relative',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-2.35rem',
                  top: '1.9rem',
                  width: '18px',
                  height: '18px',
                  borderRadius: '9999px',
                  background: 'var(--bg)',
                  border: '2px solid #6366f1',
                  boxShadow: '0 0 12px rgba(99, 102, 241, 0.6)',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                  }}
                >
                  <Briefcase size={18} color="#a5b4fc" />
                  <h3 style={{ fontSize: '1.2rem' }}>{exp.role}</h3>
                  <span style={{ color: 'var(--text-muted)' }}>
                    @ {exp.company}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: '#22d3ee',
                  }}
                >
                  {exp.period}
                </span>
              </div>

              <p
                style={{
                  color: 'var(--text-muted)',
                  lineHeight: 1.65,
                  margin: '0 0 1rem',
                }}
              >
                {exp.summary}
              </p>

              <ul
                style={{
                  margin: 0,
                  paddingLeft: '1.2rem',
                  color: '#cbd5e1',
                  fontSize: '0.92rem',
                  lineHeight: 1.65,
                }}
              >
                {exp.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
