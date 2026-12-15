import { useEffect, useState } from 'react';
import { ArchiveSection } from './components/ArchiveSection';
import { ArchitectureBento } from './components/ArchitectureBento';
import { CommandPalette } from './components/CommandPalette';
import { ContactDrawer } from './components/ContactDrawer';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GitHubFeedSection } from './components/GitHubFeedSection';
import { Hero } from './components/Hero';
import { LinkedInPostsSection } from './components/LinkedInPostsSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolio';
import { useLiveStreak } from './hooks/useLiveStreak';

export function App() {
  const { formattedDays, formattedLower, isLive } = useLiveStreak();
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Ignore if clipboard API is restricted
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="bg-dot-matrix min-h-screen overflow-x-clip">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setCmdOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />
      <main>
        <Hero
          copied={copied}
          onCopyEmail={handleCopyEmail}
          onOpenCommandPalette={() => setCmdOpen(true)}
          onOpenContact={() => setContactOpen(true)}
          streakText={formattedLower}
          streakLive={isLive}
        />
        <ArchitectureBento
          theme={theme}
          streakLabel={formattedDays}
          streakLive={isLive}
        />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <GitHubFeedSection />
        <CredentialsSection />
        <LinkedInPostsSection />
        <ArchiveSection />
      </main>
      <Footer />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={toggleTheme}
        onCopyEmail={handleCopyEmail}
        onOpenContact={() => setContactOpen(true)}
      />
      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
