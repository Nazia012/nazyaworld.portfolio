import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import About from '../components/About';

export default function DeveloperPortfolio() {
  return (
    <main className="max-w-6xl mx-auto px-6 pt-32 sm:pt-40 flex flex-col gap-32">
      <Hero />
      <Projects />
      <Skills />
      <About />
    </main>
  );
}
