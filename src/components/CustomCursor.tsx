import { useEffect, useState, useRef } from 'react';

interface CustomCursorProps {
  hoverText: string | null;
}

export default function CustomCursor({ hoverText }: CustomCursorProps) {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    setIsHovered(!!hoverText);
  }, [hoverText]);

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block transition-all duration-300 ease-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {/* Central Point */}
      <div 
        className={`w-2.5 h-2.5 rounded-full bg-cyan-400 transition-all duration-300 ${
          isHovered ? 'scale-150 bg-white shadow-[0_0_10px_#22d3ee]' : ''
        }`} 
      />

      {/* Radar Ring */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-500/40 transition-all duration-500 ease-out flex items-center justify-center ${
          isHovered 
            ? 'w-24 h-24 bg-cyan-950/10 backdrop-blur-[2px] border-cyan-400/80 scale-100 rotate-45' 
            : 'w-6 h-6 border-transparent scale-50 rotate-0'
        }`}
      >
        {/* Radar Crosshairs */}
        {isHovered && (
          <>
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cyan-400/30 -translate-x-1/2 pointer-events-none" />
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cyan-400/30 -translate-y-1/2 pointer-events-none" />
            <span className="text-[9px] font-mono tracking-widest text-cyan-300 uppercase absolute whitespace-nowrap -bottom-8 bg-black/80 px-2 py-0.5 border border-cyan-500/20 rounded">
              {hoverText}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
