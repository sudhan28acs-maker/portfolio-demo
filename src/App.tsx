import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoAbout } from './components/BentoAbout';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { useScrollRevealFallback } from './hooks/useScrollReveal';

export function App() {
  useScrollRevealFallback();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BentoAbout />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <footer
        style={{
          borderTop: '1px solid var(--border)',
          paddingBlock: '2rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
        }}
      >
        <div className="container">
          &copy; {new Date().getFullYear()} Alex Rivera. Crafted with React,
          TypeScript &amp; CSS Scroll-Driven Animations.
        </div>
      </footer>
    </>
  );
}

export default App;
