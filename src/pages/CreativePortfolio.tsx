import { motion } from 'framer-motion';
import { Play, Image as ImageIcon, MonitorSmartphone, Palette } from 'lucide-react';

export default function CreativePortfolio() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 pt-32 sm:pt-40 pb-32">
      {/* Creative Hero */}
      <motion.div 
        className="text-center mb-32"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter mb-6">
          Beyond the Code.
        </h1>
        <p className="text-xl sm:text-2xl text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
          Exploring dimensions through 3D visualization, video editing, and digital design.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {/* Highlight 3D Project (Spans 2 columns) */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass-card p-8 min-h-[400px] flex flex-col justify-end group cursor-pointer relative overflow-hidden">
          <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors z-0" />
          {/* Placeholder for 3D Render Image/Video */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <Palette size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-color)]" />
              3D Visuals
            </div>
            <h3 className="text-3xl font-bold">Abstract Geometry</h3>
            <p className="text-[var(--text-muted)] mt-2">Blender • Cinematic Lighting • Texturing</p>
          </div>
        </motion.div>

        {/* Video Editing Reel */}
        <motion.div variants={itemVariants} className="glass-card p-8 min-h-[400px] flex flex-col justify-end group cursor-pointer relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <Play size={80} />
          </div>
          <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors z-0" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-color)]" />
              Motion / Video
            </div>
            <h3 className="text-2xl font-bold">Showreel 2026</h3>
            <p className="text-[var(--text-muted)] mt-2">Premiere Pro • After Effects</p>
          </div>
        </motion.div>

        {/* UI/UX Design */}
        <motion.div variants={itemVariants} className="glass-card p-8 min-h-[350px] flex flex-col justify-end group cursor-pointer relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <MonitorSmartphone size={80} />
          </div>
          <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors z-0" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-color)]" />
              UI / UX
            </div>
            <h3 className="text-2xl font-bold">Concept Dashboards</h3>
            <p className="text-[var(--text-muted)] mt-2">Figma • Interaction Design</p>
          </div>
        </motion.div>

        {/* Graphic Design */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass-card p-8 min-h-[350px] flex flex-col justify-end group cursor-pointer relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <ImageIcon size={120} />
          </div>
          <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors z-0" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[var(--text-color)]" />
              Graphic Design
            </div>
            <h3 className="text-3xl font-bold">Brand Identity & Typography</h3>
            <p className="text-[var(--text-muted)] mt-2">Photoshop • Illustrator • Spatial Design</p>
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
