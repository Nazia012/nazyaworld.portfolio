import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Code2, Activity, Sparkles } from 'lucide-react';

export default function Hero() {

  return (
    <section className="relative min-h-[70vh] flex items-center pt-20">


      <div className="w-full grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-8 items-center">
        {/* Main Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
              Nazia Farhat
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl sm:text-2xl text-[var(--text-muted)] max-w-2xl leading-relaxed mb-10"
          >
            Building thoughtful digital experiences through code, design, and experimentation.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#work" className="flex items-center gap-2 px-6 py-3 bg-[var(--text-color)] text-[var(--bg-color)] rounded-full font-medium hover:scale-105 transition-transform">
              View Work <ArrowRight size={18} />
            </a>
            <a href="mailto:z60887918@gmail.com" className="flex items-center gap-2 px-6 py-3 border border-[var(--glass-border)] rounded-full font-medium hover:bg-[var(--surface-color)] transition-colors">
              Contact
            </a>
            <div className="flex items-center gap-4 ml-2 border-l border-[var(--glass-border)] pl-6">
              <a href="https://github.com/Nazia012" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/nazia-f" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* System Status Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass-card p-6 lg:self-start z-10"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">System Status</h3>

          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Code2 size={18} className="text-[var(--accent-color)] shrink-0 mt-0.5" />
              <div>
                <div className="text-[var(--text-muted)] text-xs mb-0.5">Current Focus</div>
                <div className="font-medium">Frontend Development</div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Activity size={18} className="text-[var(--accent-color)] shrink-0 mt-0.5" />
              <div>
                <div className="text-[var(--text-muted)] text-xs mb-0.5">Status</div>
                <div className="font-medium">Building</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[var(--accent-color)] shrink-0 mt-0.5" />
              <div>
                <div className="text-[var(--text-muted)] text-xs mb-0.5">Location</div>
                <div className="font-medium">India</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Sparkles size={18} className="text-[var(--accent-color)] shrink-0 mt-0.5" />
              <div>
                <div className="text-[var(--text-muted)] text-xs mb-0.5">Interests</div>
                <div className="font-medium">UI Systems, Creative Tech, Interfaces</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
