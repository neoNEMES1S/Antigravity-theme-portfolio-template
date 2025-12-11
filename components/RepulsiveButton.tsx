import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface RepulsiveButtonProps {
  text: string;
}

export const RepulsiveButton: React.FC<RepulsiveButtonProps> = ({ text }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for smooth return to center
  const springConfig = { damping: 15, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const dist = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      const triggerDistance = 150;
      
      if (dist < triggerDistance) {
        // Calculate repulsion vector
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const force = (triggerDistance - dist) / 2; // Strength of repulsion
        
        // Move opposite to mouse
        x.set(Math.cos(angle) * -force);
        y.set(Math.sin(angle) * -force);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <div className="relative inline-block p-8"> {/* Padding gives space to move */}
      <motion.button
        ref={ref}
        style={{ x: springX, y: springY }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative group bg-stark text-void px-12 py-6 font-bold text-xl uppercase tracking-widest transition-all active:scale-95"
      >
        <span className="relative z-10">{text}</span>
        
        {/* Brutalist Shadow/Border Effect */}
        <div className="absolute top-0 left-0 w-full h-full border border-void transform translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-200"></div>
        
        {/* Hover Glitch Overlay */}
        <div className={`absolute inset-0 bg-alert mix-blend-multiply opacity-0 ${hovered ? 'opacity-20 animate-pulse' : ''}`}></div>
      </motion.button>
    </div>
  );
};