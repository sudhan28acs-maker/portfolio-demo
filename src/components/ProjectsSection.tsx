import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolioData';

const CATEGORIES = ['All', 'Web Apps', 'Design Systems', 'AI & 3D'] as const;

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section id="projects" style={{ paddingBlock: '5rem' }}>
      <div className="container">
        <div
          className="reveal-on-scroll"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.5rem',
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
              02 / Selected Work
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
                marginTop: '0.5rem',
              }}
            >
              Featured Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    border: '1px solid',
                    borderColor: isActive
                      ? 'rgba(99, 102, 241, 0.6)'
                      : 'var(--border)',
                    background: isActive
                      ? 'rgba(99, 102, 241, 0.2)'
                      : 'rgba(255, 255, 255, 0.03)',
                    color: isActive ? '#e0e7ff' : 'var(--text-muted)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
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
                gap: '1.5rem',
              }}
            >
              <div>
                <div
                  style={{
                    height: '140px',
                    borderRadius: '0.9rem',
                    background: `linear-gradient(135deg, ${project.accent.replace(
                      /from-|via-|to-/g,
                      ''
                    )})`,
                    backgroundImage:
                      'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(34,211,238,0.16))',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '9999px',
                      background: 'rgba(7, 7, 11, 0.65)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {project.category}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {project.year}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>
                  {project.title}
                </h3>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {project.subtitle}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '0.4rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: '#cbd5e1',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  style={{
                    width: '100%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    padding: '0.7rem 1rem',
                    borderRadius: '0.75rem',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    transition: 'background-color 0.2s ease',
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      'rgba(99, 102, 241, 0.22)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      'rgba(255, 255, 255, 0.06)')
                  }
                >
                  Inspect Case Study
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native <dialog> Modal with @starting-style */}
      <dialog
        ref={dialogRef}
        className="project-dialog"
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <div style={{ padding: '2rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: '#22d3ee',
                  }}
                >
                  {selectedProject.category} &bull; {selectedProject.year}
                </span>
                <h3 style={{ fontSize: '1.65rem', marginTop: '0.25rem' }}>
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                style={{
                  padding: '0.45rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <p
              style={{
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                marginBottom: '1.5rem',
              }}
            >
              {selectedProject.description}
            </p>

            <h4
              style={{
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#a5b4fc',
                marginBottom: '0.75rem',
              }}
            >
              Key Highlights
            </h4>
            <ul
              style={{
                margin: '0 0 1.75rem',
                paddingLeft: '1.25rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
              }}
            >
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.65rem 1.25rem',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #6366f1, #22d3ee)',
                  color: '#07070b',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                }}
              >
                Live Demo <ExternalLink size={15} />
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.65rem 1.25rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1px solid var(--border)',
                  fontSize: '0.88rem',
                }}
              >
                Source Code <Github size={15} />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
