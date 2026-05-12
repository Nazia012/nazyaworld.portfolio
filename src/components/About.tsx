import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="scroll-mt-32 pb-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Beyond the Code</h2>
          <div className="space-y-6 text-lg text-[var(--text-muted)] leading-relaxed">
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
            <p className="text-[var(--text-color)] font-medium pt-4">
              Building thoughtful experiences, one pixel at a time.
            </p>
          </div>
        </div>
        
        <div className="relative aspect-square max-w-md mx-auto w-full">
          <motion.div 
            className="absolute inset-0 glass-card rotate-3 overflow-hidden"
            initial={{ rotate: 0 }}
            whileInView={{ rotate: 3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {/* Placeholder for an artistic portrait or abstract representation */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-color)]/20 to-transparent" />
            <div className="absolute inset-4 border border-[var(--glass-border)] rounded-2xl flex items-center justify-center bg-[var(--surface-color)]/30 backdrop-blur-sm">
              <span className="font-heading text-[var(--text-muted)] tracking-widest uppercase text-sm">Creative Space</span>
            </div>
          </motion.div>
          <motion.div 
            className="absolute inset-0 glass-card -rotate-2"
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
