import { Sparkles } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  return (
    <header
      style={{
        position: 'sticky',
        top: '1rem',
        zIndex: 40,
        paddingInline: '1rem',
      }}
    >
      <nav
        aria-label="Primary"
        className="glass-card"
        style={{
          maxWidth: '780px',
          marginInline: 'auto',
          padding: '0.65rem 1.25rem',
          borderRadius: '9999px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a
          href="#top"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1rem',
          }}
        >
          <Sparkles size={18} color="#22d3ee" />
          <span>Alex Rivera</span>
        </a>

        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'var(--text)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'var(--text-muted)')
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.8rem',
            fontWeight: 500,
            padding: '0.4rem 0.85rem',
            borderRadius: '9999px',
            background: 'rgba(99, 102, 241, 0.16)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            color: '#c7d2fe',
          }}
        >
          <span
            className="pulse-dot"
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '9999px',
              background: '#34d399',
              display: 'inline-block',
            }}
          />
          Available
        </a>
      </nav>
    </header>
  );
}
