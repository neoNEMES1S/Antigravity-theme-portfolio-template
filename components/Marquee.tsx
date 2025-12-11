import React from 'react';
import { motion } from 'framer-motion';

export const Marquee: React.FC = () => {
  return (
    <div className="w-full py-3 overflow-hidden flex bg-void text-stark border-t border-stark relative">
      <motion.div
        className="flex whitespace-nowrap font-mono text-sm tracking-widest"
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="mx-8">
            ZERO MASS // INFINITE VELOCITY // DROP THE WEIGHT // LIFT OFF // GRAVITY IS A SUGGESTION // 
          </span>
        ))}
      </motion.div>
      
      {/* Vignette for Fade */}
      <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-void to-transparent pointer-events-none"></div>
      <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-void to-transparent pointer-events-none"></div>
    </div>
  );
};