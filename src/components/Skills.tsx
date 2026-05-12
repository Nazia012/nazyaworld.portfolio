import { useState } from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = ['Frontend', 'Backend', 'Tools', 'Creative Tools'];

const SKILLS = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'TailwindCSS', category: 'Frontend' },
  { name: 'Framer Motion', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'Git', category: 'Tools' },
  { name: 'Docker', category: 'Tools' },
  { name: 'Figma', category: 'Creative Tools' },
  { name: 'Spline', category: 'Creative Tools' },
  { name: 'Three.js', category: 'Creative Tools' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredSkills = activeCategory 
    ? SKILLS.filter(s => s.category === activeCategory)
    : SKILLS;

  return (
    <section id="skills" className="scroll-mt-32">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technical Arsenal</h2>
        <p className="text-[var(--text-muted)] max-w-xl">
          A blend of engineering precision and creative expression.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Categories / Filters */}
        <div className="flex md:flex-col flex-wrap gap-2 md:w-48 shrink-0">
          <button
            onClick={() => setActiveCategory(null)}
            className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === null 
                ? 'bg-[var(--text-color)] text-[var(--bg-color)]' 
                : 'hover:bg-[var(--text-color)]/5 text-[var(--text-muted)]'
            }`}
          >
            All Skills
          </button>
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-[var(--text-color)] text-[var(--bg-color)]' 
                  : 'hover:bg-[var(--text-color)]/5 text-[var(--text-muted)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="flex-grow grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 auto-rows-max"
        >
          {filteredSkills.map(skill => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
              key={skill.name}
              className="glass-card p-4 flex items-center justify-center text-center transition-all cursor-default"
            >
              <span className="font-medium text-sm">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
