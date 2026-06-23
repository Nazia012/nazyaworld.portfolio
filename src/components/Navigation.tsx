import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

export default function Navigation() {
  const { mode, toggleMode, theme, toggleTheme } = useTheme();

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-4 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between glass-card px-6 py-3">
        <div className="font-heading font-medium tracking-wide">NF</div>
        
        <div className="hidden sm:flex items-center gap-8 text-sm font-medium">
          <a href="#work" className="hover:text-(--accent-color) transition-colors">Work</a>
          {mode === 'work' && (
            <a href="#skills" className="hover:text-(--accent-color) transition-colors">Skills</a>
          )}
          <a href="#about" className="hover:text-(--accent-color) transition-colors">About</a>
          <a href="/resume.pdf" target="_blank" className="hover:text-(--accent-color) transition-colors">Resume</a>
        </div>

        <div className="flex items-center gap-4">
          {mode === 'work' && (
            <button 
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-(--glass-border) bg-(--surface-color) hover:bg-opacity-80 transition-all text-(--text-color)"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          )}

          <button 
            onClick={toggleMode}
            className="relative flex items-center gap-2 px-4 py-2 rounded-full overflow-hidden border border-(--glass-border) bg-(--surface-color) hover:bg-opacity-80 transition-all"
          >
            <span className="relative z-10 text-xs font-semibold tracking-widest uppercase">
              {mode === 'work' ? 'Work Mode' : 'Beyond Mode'}
            </span>
            <motion.div 
              layout
              className="absolute inset-0 bg-(--accent-color) opacity-10"
              initial={false}
              animate={{ 
                x: mode === 'beyond' ? '0%' : '-100%',
                opacity: mode === 'beyond' ? 0.2 : 0 
              }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
