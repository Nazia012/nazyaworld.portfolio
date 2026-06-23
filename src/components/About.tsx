import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import beyondPreview from '../assets/beyond_preview.png';

export default function About() {
  const { toggleMode } = useTheme();

  return (
    <section id="about" className="scroll-mt-32 pb-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Beyond the Code</h2>
          <div className="space-y-6 text-lg text-(--text-muted) leading-relaxed">
            <p>
              I am a first-year Computer Science student and creative developer. But titles aside, 
              I am driven by a deep curiosity for how things feel, not just how they function.
            </p>
            <p>
              My journey into development started with a fascination for interfaces—the invisible bridges 
              between human intent and digital execution. I love crafting spaces that feel calm, intelligent, 
              and subtly futuristic. 
            </p>
            <p>
              When I'm not writing code or tweaking animations, I'm usually experimenting with new 
              interaction models, reading about design systems, or dissecting the micro-interactions 
              of tools I use every day.
            </p>
            <p className="text-(--text-color) font-medium pt-4">
              Building thoughtful experiences, one pixel at a time.
            </p>
            <div className="pt-4">
              <button
                onClick={toggleMode}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-(--accent-color) hover:opacity-85 transition-all cursor-pointer"
              >
                <span>Initialize Beyond Mode</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="relative aspect-square max-w-md mx-auto w-full group">
          <motion.div 
            className="absolute inset-0 glass-card rotate-3 overflow-hidden cursor-pointer"
            onClick={toggleMode}
            initial={{ rotate: 0 }}
            whileInView={{ rotate: 3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <img 
              src={beyondPreview} 
              alt="Beyond Mode Preview" 
              className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-blue-400 uppercase tracking-widest block">interactive 3d space</span>
                <span className="font-heading text-white font-bold text-lg tracking-wide block">Neptune System</span>
              </div>
              <span className="font-mono text-[9px] text-neutral-300 border border-neutral-700/50 bg-black/45 px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-xs">
                Launch Beyond
              </span>
            </div>
          </motion.div>
          <motion.div 
            className="absolute inset-0 glass-card -rotate-2 -z-10"
            initial={{ rotate: 0 }}
            whileInView={{ rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
          />
        </div>
      </div>
    </section>
  );
}
