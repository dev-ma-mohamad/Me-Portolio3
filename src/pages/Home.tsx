import { useCallback, useState } from 'react';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Experience } from '../components/Experience';
import { GithubSection } from '../components/GithubSection';
import { Hero } from '../components/Hero';
import { InteractiveTerminal } from '../components/InteractiveTerminal';
import { Projects } from '../components/Projects';
import { Skills } from '../components/Skills';

export function Home() {
  const [projectFilterQuery, setProjectFilterQuery] = useState<{
    term: string;
    nonce: number;
  } | null>(null);

  const handleSelectSkillQuery = useCallback((term: string) => {
    setProjectFilterQuery((prev) => ({ term, nonce: (prev?.nonce ?? 0) + 1 }));
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <InteractiveTerminal />
      <Skills onSelectSkillQuery={handleSelectSkillQuery} />
      <Projects externalQuery={projectFilterQuery} />
      <Experience />
      <GithubSection />
      <Contact />
    </main>
  );
}

export default Home;
