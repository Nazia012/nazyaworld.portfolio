import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, ExternalLink, X, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const PROJECTS = [
  {
    id: 1,
    title: 'StudentOS Academic Assistant',
    description: 'An AI-powered academic survival assistant built to cure "exam paralysis." It transforms unstructured syllabi and messy notes into actionable, prioritized study plans in seconds.',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'Google Gemini API'],
    github: 'https://github.com/Nazia012/studentOS-AI.git',
    live: '#',
    color: 'from-[var(--accent-color)]/60 to-[var(--accent-color)]/10',
    hackathon: 'Built at Hack Bramha: Hack Days',
    details: {
      problem: 'Students struggle with "exam paralysis," caused by overwhelming amounts of unstructured data and generic, unhelpful academic advice.',
      approach: 'Engineered a Glassmorphism web app using the Gemini API to analyze uploaded syllabi. We incorporated a custom "Panic Mode" toggle that dynamically shifts the AI into an emergency 80/20 revision strategy.',
      result: 'A dynamic dashboard that instantly extracts deadlines, prioritizes high-impact study topics, and automatically generates direct Google and YouTube tutorial links for immediate action.', 
      reflection: 'Learned how to effectively integrate and prompt LLM APIs to deliver highly structured, specific advice while maintaining a fluid user experience under strict time constraints.' 
    }

  },
 {
    id: 2,
    title: 'AI-ML Learning Journey',
    description: 'Documenting my progress as I dive into the world of AI and Machine Learning, starting from the basics.',
    tech: ['Python', 'Problem Solving', 'Data Basics'],
    github: 'https://github.com/Nazia012/ai-ml-journey.git',
    live: '#',
    color: 'from-[var(--accent-color)]/40 to-transparent',
    details: {
      problem: 'AI and Machine Learning can be overwhelming to start without a strong grasp of Python and logical thinking.',
      approach: 'Following a hands-on roadmap to master Python fundamentals, math for ML, and data libraries.',
      result: 'A repository filled with practice scripts, solved logic problems, and my early AI experiments and projects.',
      reflection: 'Learning that building a strong foundation in Python now makes understanding complex AI models much easier later.'
    } 
  },
  {
    id: 3,
    title: 'BharatQuest UI Architecture',
    description: 'Modernized application UI replacing floating voice-interaction with a robust navigation and settings framework.',
    tech: ['React', 'CSS Modules', 'Context API'],
    github: 'https://github.com/Sumeet-basfore/BharatQuest.git',
    live: '#',
    color: 'from-[var(--accent-color)]/50 to-[var(--accent-color)]/5',
    details: {
      problem: 'The previous gamified aesthetic undermined the seriousness of scam warning alerts.',
      approach: 'Overhauled the architecture to introduce a professional, realistic security-focused interface and a robust settings framework.',
      result: 'Improved credibility of the application and provided users with better control over their experience via theme and font size toggles.',
      reflection: 'Navigated the challenge of transitioning an existing app architecture while maintaining core functionality.'
    }
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const { mode } = useTheme();

  return (
    <section id="work" className="scroll-mt-32">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Selected Work</h2>
          <p className="text-[var(--text-muted)] max-w-xl">
            A collection of digital experiences focusing on clean interfaces, robust architecture, and thoughtful interactions.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <motion.div
            layoutId={`project-${project.id}`}
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="glass-card p-6 cursor-pointer group hover:-translate-y-2 relative overflow-hidden flex flex-col h-full"
          >


            <div className="relative z-10 flex-grow flex flex-col">
              <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--accent-color)] transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-[var(--text-color)]/5 text-[var(--text-muted)]">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center text-sm font-medium text-[var(--accent-color)] opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                View Case Study <ChevronRight size={16} className="ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              layoutId={`project-${selectedProject.id}`}
              className={`w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 sm:p-12 relative shadow-2xl ${mode === 'beyond' ? 'bg-[#e6e4df]/95 backdrop-blur-xl' : 'bg-[#ffffff]'
                }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[var(--text-color)]/5 hover:bg-[var(--text-color)]/10 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="max-w-2xl">
                <h2 className="text-4xl font-bold mb-4">{selectedProject.title}</h2>
                <p className="text-xl text-[var(--text-muted)] mb-8">{selectedProject.description}</p>

                <div className="flex gap-4 mb-12">
                  <a href={selectedProject.github} className="flex items-center gap-2 px-5 py-2.5 bg-[var(--text-color)] text-[var(--bg-color)] rounded-full text-sm font-medium hover:scale-105 transition-transform">
                    <GitBranch size={16} /> GitHub
                  </a>
                  <a href={selectedProject.live} className="flex items-center gap-2 px-5 py-2.5 border border-[var(--glass-border)] rounded-full text-sm font-medium hover:bg-[var(--text-color)]/5 transition-colors">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>

                <div className="space-y-10">
                  <section>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">The Problem</h4>
                    <p className="leading-relaxed">{selectedProject.details.problem}</p>
                  </section>

                  <section>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">Approach & Process</h4>
                    <p className="leading-relaxed">{selectedProject.details.approach}</p>
                  </section>

                  <section>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">Final Result</h4>
                    <p className="leading-relaxed">{selectedProject.details.result}</p>
                  </section>

                  <section className="p-6 rounded-2xl bg-[var(--accent-color)]/5 border border-[var(--accent-color)]/10">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--accent-color)] mb-3">Reflection</h4>
                    <p className="leading-relaxed text-[var(--text-color)]">{selectedProject.details.reflection}</p>
                  </section>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
