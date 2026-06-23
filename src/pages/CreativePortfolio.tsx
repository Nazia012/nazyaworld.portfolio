import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import NeptuneSystem from '../components/NeptuneSystem';
import MoonDetails from '../components/MoonDetails';

function DockItem({
  children,
  mouseY,
  onClick,
  onMouseEnter,
  onMouseLeave,
  className,
}: {
  children: React.ReactNode;
  mouseY: any;
  onClick: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  className: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseY, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    const centerY = bounds.y + bounds.height / 2;
    return val - centerY;
  });

  const scaleTransform = useTransform(distance, [-120, 0, 120], [1, 1.5, 1]);
  const scale = useSpring(scaleTransform, { mass: 0.1, stiffness: 200, damping: 15 });

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ scale, transformOrigin: 'right center' }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

type ViewState = 'hero' | 'orbit' | 'moon';
type MoonType = 'triton' | 'proteus' | 'nereid' | 'larissa';

export default function CreativePortfolio() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [viewState, setViewState] = useState<ViewState>('hero');
  const [activeMoon, setActiveMoon] = useState<MoonType | null>(null);
  const [hoveredMoon, setHoveredMoon] = useState<MoonType | null>(null);
  const mouseY = useMotionValue(Infinity);

  // Jump to specific scroll zones when UI items are clicked
  const scrollToZone = (pct: number) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: pct * docHeight,
      behavior: 'smooth'
    });
  };

  // Monitor native scroll to map to camera spline path and active view state
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const pct = window.scrollY / docHeight;
      setScrollProgress(pct);

      // Map scroll progress zones to views (0.90+ is the About Section)
      if (pct < 0.12) {
        setViewState('hero');
        setActiveMoon(null);
      } else if (pct >= 0.12 && pct < 0.28) {
        setViewState('orbit');
        setActiveMoon(null);
      } else if (pct >= 0.28 && pct < 0.44) {
        setViewState('moon');
        setActiveMoon('triton');
      } else if (pct >= 0.44 && pct < 0.60) {
        setViewState('moon');
        setActiveMoon('proteus');
      } else if (pct >= 0.60 && pct < 0.76) {
        setViewState('moon');
        setActiveMoon('nereid');
      } else if (pct >= 0.76 && pct < 0.90) {
        setViewState('moon');
        setActiveMoon('larissa');
      } else {
        // High scroll is About Section - zoom out camera slightly
        setViewState('orbit');
        setActiveMoon(null);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to hash changes (navbar clicks) to jump to respective zones
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#work') {
        scrollToZone(0.20); // Scroll to planet/moons list area
      } else if (hash === '#about') {
        scrollToZone(0.96); // Scroll to About overlay area
      }
    };
    window.addEventListener('hashchange', handleHash);
    // Run on mount
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleEnterSystem = () => {
    scrollToZone(0.20);
  };

  const handleMoonSelect = (moon: MoonType | null) => {
    if (moon === null) {
      scrollToZone(0.20);
    } else {
      const targets: Record<MoonType, number> = {
        triton: 0.36,
        proteus: 0.52,
        nereid: 0.68,
        larissa: 0.83
      };
      scrollToZone(targets[moon]);
    }
  };

  const moons: { id: MoonType; label: string; cat: string; pct: number }[] = [
    { id: 'triton', label: 'Triton', cat: 'Video Editing', pct: 0.36 },
    { id: 'proteus', label: 'Proteus', cat: 'Graphic Design', pct: 0.52 },
    { id: 'nereid', label: 'Nereid', cat: 'Web Dev & UI/UX', pct: 0.68 },
    { id: 'larissa', label: 'Larissa', cat: 'Digital Art', pct: 0.83 },
  ];

  const showAbout = scrollProgress >= 0.90;

  return (
    <div className="relative bg-black text-white selection:bg-blue-500/30">
      {/* 600vh scroll height to support scrollytelling path */}
      <div className="absolute inset-0 h-[600vh] pointer-events-none z-0" />

      {/* Fixed 3D Viewport */}
      <div className="fixed inset-0 w-screen h-screen z-10 pointer-events-none">
        <div className="absolute inset-0 pointer-events-auto">
          <NeptuneSystem
            viewState={viewState}
            activeMoon={activeMoon}
            hoveredMoon={hoveredMoon}
            onMoonSelect={handleMoonSelect}
            setHoverText={() => { }}
            scrollProgress={scrollProgress}
          />
        </div>
      </div>

      {/* Nebula Backdrop */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(30,58,138,0.12)_0%,rgba(0,0,0,1)_85%)] pointer-events-none z-0" />

      {/* Interface Overlay layer */}
      <div className="fixed inset-0 w-full h-full z-20 pointer-events-none flex flex-col justify-between p-8 sm:p-12 select-none">

        {/* Top Header */}
        <header className="flex justify-between items-start pointer-events-auto">
          <div className="font-mono text-[10px] text-neutral-500 space-y-1">
            <div>SYS.NEPTUNE_OS // v4.3</div>
            <div>SCROLL_PROGRESS // {Math.round(scrollProgress * 100)}%</div>
          </div>
          <div className="font-mono text-[10px] text-neutral-500 text-right">
            CURRENT_SECTOR // {showAbout ? 'ABOUT' : (activeMoon ? activeMoon.toUpperCase() : viewState.toUpperCase())}
          </div>
        </header>

        {/* State 1: Hero Landing or Hovered Moon Details */}
        <AnimatePresence mode="wait">
          {hoveredMoon ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" key="hovered-details">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-center px-4 max-w-2xl"
              >
                <span className="font-mono text-xs sm:text-sm tracking-[0.4em] text-blue-500 uppercase mb-4 block">
                  {hoveredMoon === 'triton' && 'Triton // Video Editing & Motion Graphics'}
                  {hoveredMoon === 'proteus' && 'Proteus // Photo Editing & Graphic Design'}
                  {hoveredMoon === 'nereid' && 'Nereid // Web Development & UI/UX'}
                  {hoveredMoon === 'larissa' && 'Larissa // Digital Art & Generative Works'}
                </span>
                <h2 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase font-heading text-white mb-6">
                  {hoveredMoon}
                </h2>
                <p className="font-mono text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-lg mx-auto">
                  {hoveredMoon === 'triton' && 'Cinematic color grading, heavy pacing editing, and dynamic motion graphics. The volcanic ice ridges of Triton inspire high-contrast sci-fi edits.'}
                  {hoveredMoon === 'proteus' && 'Heavily cratered, irregular, and complex textures. Manipulating lighting, atmosphere, and high-fidelity matte painting to construct surreal alien environments.'}
                  {hoveredMoon === 'nereid' && 'Highly reflective, fractured ice interface designs. Clean typography, complex interactive 3D elements, and smooth client transitions.'}
                  {hoveredMoon === 'larissa' && 'Fast-orbiting, dynamic experimental art. Translating high velocity and atmospheric math into beautiful digital renders.'}
                </p>
                <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.2em] mt-8 block animate-pulse">
                  Click to Explore Portfolio Projects
                </span>
              </motion.div>
            </div>
          ) : (
            viewState === 'hero' && !showAbout && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" key="hero-landing">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8 }}
                  className="text-center px-4"
                >
                  <span className="font-mono text-xs sm:text-sm tracking-[0.4em] text-blue-500 uppercase mb-4 block">
                    creative portfolio
                  </span>
                  <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase font-heading text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 animate-pulse">
                    N-AZ1A
                  </h1>
                  <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-neutral-500 uppercase mt-4 block">
                    Scroll Down or Click Enter to Dive
                  </span>

                  <div className="mt-12 pointer-events-auto flex justify-center">
                    <button
                      onClick={handleEnterSystem}
                      className="group relative px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase text-white bg-transparent border border-blue-500/20 rounded-full hover:border-blue-500 overflow-hidden transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.05)] hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] cursor-pointer"
                    >
                      <span className="relative z-10">Enter System</span>
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-blue-950/40 transition-transform duration-300" />
                    </button>
                  </div>
                </motion.div>
              </div>
            )
          )}
        </AnimatePresence>

        {/* State 2: Orbit view instructions */}
        <AnimatePresence>
          {viewState === 'orbit' && !showAbout && (
            <div className="absolute inset-x-0 bottom-16 flex justify-center pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-center"
              >
                <span className="font-mono text-xs text-blue-500 tracking-[0.3em] uppercase animate-pulse">
                  Scroll to fly-through moons or click sidebar
                </span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* State 3/4: Moon Details Overlay */}
        <AnimatePresence>
          {viewState === 'moon' && !showAbout && (
            <MoonDetails
              activeMoon={activeMoon}
              onBack={() => handleMoonSelect(null)}
            />
          )}
        </AnimatePresence>

        {/* State 5: About Section Overlay */}
        <AnimatePresence>
          {showAbout && (
            <div className="absolute inset-0 flex items-center z-40 pointer-events-none select-none">
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="w-full md:w-[45%] h-full pt-36 pb-12 px-8 sm:px-12 flex flex-col justify-between overflow-y-auto pointer-events-auto bg-gradient-to-r from-black/90 via-black/70 to-transparent backdrop-blur-sm scrollbar-thin"
              >
                <div className="space-y-8">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]" />
                    <span className="font-mono text-xs text-blue-500 uppercase tracking-widest">ABOUT THE CREATIVE</span>
                  </div>

                  <div>
                    <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white uppercase font-heading">
                      Nazia Farhat
                    </h2>
                    <div className="w-12 h-1 bg-blue-600 mt-4 shadow-[0_0_8px_#2563eb]" />
                  </div>

                  <p className="text-neutral-300 font-mono text-sm leading-relaxed max-w-lg">
                    I am a creative developer specialized in building dark-themed immersive 3D portals, interactive visual designs, and advanced motion assets. Blending technical engineering with artistic cinematic experiences.
                  </p>

                  <div className="space-y-4 pt-4">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500">Core Specialties</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 font-mono text-xs">
                        <div className="text-blue-500 mb-1">3D VISUALIZATION</div>
                        <div className="text-neutral-500">Three.js • R3F • Blender</div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 font-mono text-xs">
                        <div className="text-blue-500 mb-1">MOTION DESIGNS</div>
                        <div className="text-neutral-500">After Effects • GSAP</div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 font-mono text-xs">
                        <div className="text-blue-500 mb-1">CREATIVE WEB</div>
                        <div className="text-neutral-500">React • TailwindCSS</div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 font-mono text-xs">
                        <div className="text-blue-500 mb-1">DIGITAL ART</div>
                        <div className="text-neutral-500">Generative Renders</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-8 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                  <span>INFO // SECURE</span>
                  <span>SYSTEM_LINK // ACTIVE</span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Bottom HUD bar */}
        <footer className="flex justify-between items-end pointer-events-none mt-auto">
          <div className="font-mono text-[9px] text-neutral-600">
            © 2026 NAZYAWORLD // PORTFOLIO
          </div>
          <div className="font-mono text-[9px] text-neutral-600">
            PROJECTION // PERSPECTIVE_3D
          </div>
        </footer>
      </div>

      {/* Permanent Quick Navigation Sidebar */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-6 items-end select-none">
        <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-500 transform rotate-90 origin-right translate-y-[-24px] pr-2">
          Orbit Log
        </span>
        <div
          onMouseMove={(e) => mouseY.set(e.clientY)}
          onMouseLeave={() => mouseY.set(Infinity)}
          className="flex flex-col gap-4 items-end pr-3 border-r border-blue-500/10"
        >
          <DockItem
            mouseY={mouseY}
            onClick={() => scrollToZone(0)}
            className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer hover:text-white ${viewState === 'hero' && !showAbout ? 'text-blue-500 font-bold' : 'text-neutral-500'
              }`}
          >
            Core System
          </DockItem>
          {moons.map((m) => (
            <DockItem
              key={m.id}
              mouseY={mouseY}
              onClick={() => scrollToZone(m.pct)}
              onMouseEnter={() => setHoveredMoon(m.id)}
              onMouseLeave={() => setHoveredMoon(null)}
              className={`group flex items-center gap-3 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer hover:text-white ${activeMoon === m.id && !showAbout ? 'text-blue-500 font-bold' : 'text-neutral-500'
                }`}
            >
              <span className="hidden group-hover:inline text-[9px] text-blue-500/80">
                {m.cat}
              </span>
              {m.label}
            </DockItem>
          ))}
          <DockItem
            mouseY={mouseY}
            onClick={() => scrollToZone(0.96)}
            className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer hover:text-white ${showAbout ? 'text-blue-500 font-bold' : 'text-neutral-500'
              }`}
          >
            About
          </DockItem>
        </div>
      </div>
    </div>
  );
}
