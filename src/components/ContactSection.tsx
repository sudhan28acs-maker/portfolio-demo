import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';

const EMAIL = 'alex.rivera@example.com';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" style={{ paddingBlock: '5rem 6rem' }}>
      <div className="container">
        <div
          className="glass-card reveal-on-scroll"
          style={{
            padding: 'clamp(1.75rem, 4vw, 3rem)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: '#22d3ee',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
              }}
            >
              04 / Get in Touch
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 4vw, 2.6rem)',
                marginTop: '0.5rem',
                marginBottom: '1rem',
              }}
            >
              Let&apos;s build something remarkable.
            </h2>
            <p
              style={{
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: '1.75rem',
              }}
            >
              Whether you&apos;re launching a new product, refining a design
              system, or looking for a creative frontend partner—my inbox is
              always open.
            </p>

            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.75rem 1.2rem',
                borderRadius: '0.75rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                marginBottom: '1.5rem',
              }}
            >
              <Mail size={16} color="#22d3ee" />
              <span>{EMAIL}</span>
              {copied ? (
                <Check size={16} color="#34d399" />
              ) : (
                <Copy size={15} color="var(--text-muted)" />
              )}
            </button>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="glass-card"
                style={{
                  padding: '0.65rem',
                  borderRadius: '0.75rem',
                  display: 'inline-flex',
                }}
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-card"
                style={{
                  padding: '0.65rem',
                  borderRadius: '0.75rem',
                  display: 'inline-flex',
                }}
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            {submitted ? (
              <div
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  background: 'rgba(52, 211, 153, 0.08)',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                }}
              >
                <Check size={28} color="#34d399" />
                <h3 style={{ fontSize: '1.3rem' }}>Message received!</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                  Thanks for reaching out. I&apos;ll get back to you within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: '0.5rem',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontSize: '0.82rem',
                  }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Name
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontSize: '0.95rem',
                    }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Email
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontSize: '0.95rem',
                    }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Project details
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your timeline, goals, or idea..."
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                      fontSize: '0.95rem',
                      resize: 'vertical',
                    }}
                  />
                </label>

                <button
                  type="submit"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.5rem',
                    borderRadius: '9999px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #6366f1, #22d3ee)',
                    color: '#07070b',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                  }}
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
