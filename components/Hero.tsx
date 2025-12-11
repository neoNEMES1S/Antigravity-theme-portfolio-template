import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';

interface HeroProps {
  scrollY: MotionValue<number>;
}

export const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  const yText = useTransform(scrollY, [0, 0.5], [0, -100]);
  const opacityText = useTransform(scrollY, [0, 0.3], [1, 0]);
  const scaleText = useTransform(scrollY, [0, 0.5], [1, 1.2]);

  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center overflow-hidden">
      
      <motion.div 
        style={{ y: yText, opacity: opacityText, scale: scaleText }}
        className="z-20 text-center mix-blend-exclusion"
      >
        <h1 className="text-[12vw] leading-[0.8] font-bold tracking-tighter text-stark uppercase whitespace-nowrap">
          We Defy
          <br />
          Physics
        </h1>
      </motion.div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 font-mono text-xs text-center z-20">
        <p className="mb-2">[ SCROLL TO DISENGAGE LOCKS ]</p>
        <div className="w-[1px] h-12 bg-stark mx-auto animate-bounce"></div>
      </div>
      
      {/* Decorative Data Overlays */}
      <div className="absolute top-1/3 left-12 font-mono text-[10px] md:text-xs text-stark/50 flex flex-col gap-1">
         <span>VEL: 29,000 KM/H</span>
         <span>ALT: 400 KM</span>
         <span>INC: 51.64°</span>
      </div>

      <div className="absolute bottom-1/3 right-12 font-mono text-[10px] md:text-xs text-stark/50 flex flex-col gap-1 text-right">
         <span>ATMOSPHERE: 0%</span>
         <span>GRAVITY: DETACHED</span>
         <span>HULL: INTEGRITY 100%</span>
      </div>
    </div>
  );
};