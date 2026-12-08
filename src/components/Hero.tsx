import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { ROLES } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '86vh',
        display: 'flex',
        alignItems: 'center',
        paddingBlock: '5rem 4rem',
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid & ambient orbs */}
      <div
        className="bg-grid"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '380px',
          height: '380px',
          background: 'rgba(99, 102, 241, 0.22)',
          top: '5%',
          left: '8%',
        }}
      />
      <div
        className="ambient-orb"
        style={{
          width: '320px',
          height: '320px',
          background: 'rgba(34, 211, 238, 0.18)',
          bottom: '10%',
          right: '10%',
          animationDelay: '-5s',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          className="hero-stagger"
          style={
            {
              '--stagger-delay': '60ms',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.9rem',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: '#a5b4fc',
              marginBottom: '1.5rem',
            } as React.CSSProperties
          }
        >
          <Terminal size={14} />
          <span>Crafting expressive interfaces &amp; web experiences</span>
        </div>

        <h1
          className="hero-stagger"
          style={
            {
              '--stagger-delay': '160ms',
              fontSize: 'clamp(2.6rem, 6.5vw, 5.25rem)',
              lineHeight: 1.04,
              fontWeight: 700,
              maxWidth: '900px',
            } as React.CSSProperties
          }
        >
          Building digital products that{' '}
          <span className="gradient-text">feel alive.</span>
        </h1>

        <div
          className="hero-stagger"
          style={
            {
              '--stagger-delay': '260ms',
              marginTop: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)',
              color: 'var(--text-muted)',
            } as React.CSSProperties
          }
        >
          <span>I&apos;m Alex Rivera —</span>
          <span
            key={roleIndex}
            className="role-animate"
            style={{
              color: '#22d3ee',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
            }}
          >
            {ROLES[roleIndex]}
          </span>
        </div>

        <p
          className="hero-stagger"
          style={
            {
              '--stagger-delay': '340ms',
              marginTop: '1.25rem',
              maxWidth: '580px',
              fontSize: '1.05rem',
              lineHeight: 1.7,
              color: 'var(--text-muted)',
            } as React.CSSProperties
          }
        >
          I blend engineering rigor with kinetic typography, GPU-accelerated
          motion, and accessible design systems to turn complex ideas into
          memorable web software.
        </p>

        <div
          className="hero-stagger"
          style={
            {
              '--stagger-delay': '440ms',
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
            } as React.CSSProperties
          }
        >
          <a
            href="#projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 1.5rem',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #6366f1, #22d3ee)',
              color: '#07070b',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow =
                '0 12px 28px -6px rgba(99, 102, 241, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Explore Selected Work
            <ArrowDownRight size={18} />
          </a>

          <a
            href="#contact"
            className="glass-card"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.85rem 1.5rem',
              borderRadius: '9999px',
              fontWeight: 500,
              fontSize: '0.95rem',
            }}
          >
            Let&apos;s Collaborate
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
