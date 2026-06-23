import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ExternalLink, ArrowLeft } from 'lucide-react';

interface MoonDetailsProps {
  activeMoon: 'triton' | 'proteus' | 'nereid' | 'larissa' | null;
  onBack: () => void;
}

interface VideoProject {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  url: string;
}

interface PhotoProject {
  title: string;
  desc: string;
  img: string;
}

interface WebProject {
  title: string;
  tech: string;
  link: string;
  features: string[];
}

interface MoonConfig {
  title: string;
  category: string;
  desc: string;
  items?: (VideoProject | WebProject)[];
  before?: string;
  after?: string;
  gallery?: (PhotoProject | string)[];
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

// 3. Object-Level Interactive Tilt (3D Card Effect for preview cards)
function TiltCard({ children, className = '', onClick }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize coordinates (-0.5 to 0.5)
    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;
    
    // Max tilt angles
    const maxTilt = 8;
    const tiltX = -normalizedY * maxTilt;
    const tiltY = normalizedX * maxTilt;
    
    setTransformStyle(`perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.015)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`transition-all duration-150 ease-out ${className}`}
      style={{ transform: transformStyle, transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}

export default function MoonDetails({ activeMoon, onBack }: MoonDetailsProps) {
  const [videoModalUrl, setVideoModalUrl] = useState<string | null>(null);
  const [beforeAfterPos, setBeforeAfterPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Handle Before/After drag
  const handleMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setBeforeAfterPos(pct);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1) handleMove(e.clientX);
  };

  // Prevent scroll on body when video modal is open
  useEffect(() => {
    if (videoModalUrl) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [videoModalUrl]);

  if (!activeMoon) return null;

  const projects: Record<'triton' | 'proteus' | 'nereid' | 'larissa', MoonConfig> = {
    triton: {
      title: 'Triton',
      category: 'Video Editing & Motion Graphics',
      desc: 'Cinematic color grading, heavy pacing editing, and dynamic motion graphics. The volcanic ice ridges of Triton inspire high-contrast sci-fi edits.',
      items: [
        {
          id: 'v1',
          title: 'NEBULAE CRUCIBLE // 2026 Director\'s Cut',
          duration: '2:15',
          thumbnail: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800',
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        },
        {
          id: 'v2',
          title: 'DEEP SPACE KINETICS // Showreel',
          duration: '1:45',
          thumbnail: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=800',
          url: 'https://www.w3schools.com/html/movie.mp4',
        },
        {
          id: 'v3',
          title: 'CYAN OVERDRIVE // Sound Visualizer',
          duration: '3:10',
          thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800',
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
        }
      ] as VideoProject[]
    },
    proteus: {
      title: 'Proteus',
      category: 'Photo Editing & Graphic Design',
      desc: 'Heavily cratered, irregular, and complex textures. Manipulating lighting, atmosphere, and high-fidelity matte painting to construct surreal alien environments.',
      before: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800',
      after: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?q=80&w=800',
      gallery: [
        { title: 'Sub-Zero Atmosphere', desc: 'Photoshop Composition', img: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600' },
        { title: 'Proteus Crag', desc: 'Matte Painting', img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=600' }
      ] as PhotoProject[]
    },
    nereid: {
      title: 'Nereid',
      category: 'Web Development & UI/UX',
      desc: 'Highly reflective, fractured ice interface designs. Clean typography, complex interactive 3D elements, and smooth client transitions.',
      items: [
        {
          title: 'AETHERIS // 3D Audio Visualizer Portal',
          tech: 'Next.js • Three.js • WebGL',
          link: '#',
          features: ['Real-time audio frequency mapping', 'Custom GLSL shaders', 'Sleek dark HUD UI']
        },
        {
          title: 'KINETIC SPACE ENGINE',
          tech: 'React • GSAP • TailwindCSS',
          link: '#',
          features: ['Frictionless orbital scroll physics', 'Adaptive canvas grid system', 'Ultra-fast page state morphing']
        }
      ] as WebProject[]
    },
    larissa: {
      title: 'Larissa',
      category: 'Digital Art & Generative Works',
      desc: 'Fast-orbiting, dynamic experimental art. Translating high velocity and atmospheric math into beautiful digital renders.',
      gallery: [
        'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
        'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600',
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600'
      ] as string[]
    }
  };

  const current = projects[activeMoon];

  return (
    <div className="absolute inset-0 flex items-center z-40 pointer-events-none select-none">
      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-24 left-8 z-50 pointer-events-auto flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-500 hover:text-white transition-colors cursor-pointer bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-blue-500/20"
      >
        <ArrowLeft size={14} /> Back to System
      </button>

      {/* Main UI Overlay Panel (Left Column) */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -80 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full md:w-[45%] h-full pt-36 pb-12 px-8 sm:px-12 flex flex-col justify-between overflow-y-auto pointer-events-auto bg-gradient-to-r from-black/90 via-black/70 to-transparent backdrop-blur-sm scrollbar-thin"
      >
        <div className="space-y-8">
          {/* Category Tag */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]" />
            <span className="font-mono text-xs text-blue-500 uppercase tracking-widest">{current.category}</span>
          </div>

          {/* Heading */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white uppercase font-heading">
              {current.title}
            </h2>
            <div className="w-12 h-1 bg-blue-600 mt-4 shadow-[0_0_8px_#2563eb]" />
          </div>

          {/* Description */}
          <p className="text-neutral-400 font-mono text-sm leading-relaxed max-w-lg">
            {current.desc}
          </p>

          {/* Project Details depending on Moon */}
          <div className="pt-6">
            {activeMoon === 'triton' && current.items && (
              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">Releases & Reels</h4>
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                  {(current.items as VideoProject[]).map((item) => (
                    <TiltCard 
                      key={item.id}
                      onClick={() => setVideoModalUrl(item.url)}
                      className="group flex gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-blue-950/10 transition-all cursor-pointer items-center"
                    >
                      <div className="relative w-24 aspect-video rounded overflow-hidden bg-neutral-900 flex-shrink-0">
                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Play size={18} className="text-white group-hover:scale-125 transition-transform" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="font-mono text-xs text-blue-500">{item.duration}</span>
                        <h5 className="text-sm font-semibold text-white tracking-tight mt-1 line-clamp-2">{item.title}</h5>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>
            )}

            {activeMoon === 'proteus' && current.before && current.after && current.gallery && (
              <div className="space-y-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500">Visual Slider // Drag to Reveal</h4>
                
                {/* Working Before/After Slider */}
                <div 
                  ref={sliderRef}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 cursor-ew-resize select-none"
                >
                  {/* Before Image */}
                  <img src={current.before} alt="Original" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
                  
                  {/* After Image (clipped) */}
                  <div 
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ clipPath: `polygon(0 0, ${beforeAfterPos}% 0, ${beforeAfterPos}% 100%, 0 100%)` }}
                  >
                    <img src={current.after} alt="Edited" className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none" style={{ width: sliderRef.current?.getBoundingClientRect().width || '100%' }} />
                  </div>

                  {/* Slider Line & Handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-[2px] bg-blue-500 shadow-[0_0_8px_#3b82f6] pointer-events-none"
                    style={{ left: `${beforeAfterPos}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center border border-white/20 text-xs shadow-lg font-bold">
                      ↔
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {(current.gallery as PhotoProject[]).map((g, idx) => (
                    <TiltCard key={idx} className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <img src={g.img} alt={g.title} className="w-full aspect-square object-cover rounded-lg mb-2" />
                      <h5 className="text-xs font-semibold text-white tracking-tight">{g.title}</h5>
                      <span className="text-[10px] text-neutral-500 font-mono">{g.desc}</span>
                    </TiltCard>
                  ))}
                </div>
              </div>
            )}

            {activeMoon === 'nereid' && current.items && (
              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500">Interactive Build Logs</h4>
                <div className="space-y-4">
                  {(current.items as WebProject[]).map((item, idx) => (
                    <TiltCard key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-blue-500/20 hover:bg-blue-950/5 transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="text-md font-semibold text-white tracking-tight">{item.title}</h5>
                        <a href={item.link} className="text-blue-500 hover:text-white transition-colors cursor-pointer">
                          <ExternalLink size={16} />
                        </a>
                      </div>
                      <span className="text-xs font-mono text-blue-500/80 mb-3 block">{item.tech}</span>
                      <ul className="space-y-1">
                        {item.features.map((feat, fidx) => (
                          <li key={fidx} className="text-xs text-neutral-400 font-mono flex items-center gap-2">
                            <span className="w-1 h-1 bg-blue-500 rounded-full" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </TiltCard>
                  ))}
                </div>
              </div>
            )}

            {activeMoon === 'larissa' && current.gallery && (
              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-2">Generative Render Feed</h4>
                <div className="grid grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                  {(current.gallery as string[]).map((img, idx) => (
                    <TiltCard key={idx} className="relative group rounded-lg overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer">
                      <img src={img} alt="Render" className="w-full aspect-video sm:aspect-square object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                        <span className="text-[10px] font-mono text-blue-300">RENDER_LARISSA_#{idx+103}</span>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer info in Overlay */}
        <div className="border-t border-white/10 pt-6 mt-8 flex justify-between items-center text-[10px] font-mono text-neutral-500">
          <span>NEPTUNE // CORE SYSTEM</span>
          <span>MOON_DIVE // CONFIRMED</span>
        </div>
      </motion.div>

      {/* Video Modal Player (Full Screen Overlay) */}
      <AnimatePresence>
        {videoModalUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md pointer-events-auto"
          >
            <div className="relative w-full max-w-4xl aspect-video bg-neutral-900 border border-blue-500/20 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)]">
              <button
                onClick={() => setVideoModalUrl(null)}
                className="absolute top-4 right-4 z-55 text-neutral-400 hover:text-white bg-black/40 backdrop-blur-sm p-2 rounded-full cursor-pointer hover:scale-110 transition-transform"
              >
                <X size={20} />
              </button>
              
              <video
                src={videoModalUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
