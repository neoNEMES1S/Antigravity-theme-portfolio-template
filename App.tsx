import React, { useRef } from 'react';
import { Hero } from './components/Hero';
import { PhysicsLayer } from './components/PhysicsLayer';
import { Marquee } from './components/Marquee';
import { Navigation } from './components/Navigation';
import { RepulsiveButton } from './components/RepulsiveButton';
import { useScroll, useTransform, motion } from 'framer-motion';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax effects for background elements
  const yBackend = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  
  return (
    <div ref={containerRef} className="relative min-h-[200vh] bg-void text-stark font-sans cursor-crosshair selection:bg-stark selection:text-void">
      {/* Background Grid - Static */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20" 
           style={{ 
             backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', 
             backgroundSize: '100px 100px' 
           }} 
      />

      <Navigation />

      {/* Physics Layer - Floats above background, below content */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
         <PhysicsLayer />
      </div>

      {/* Main Scroll Content */}
      <main className="relative z-20 flex flex-col items-center w-full">
        
        {/* Section 1: Hero */}
        <section className="h-screen w-full flex flex-col justify-center items-center relative border-b border-stark/20">
          <Hero scrollY={scrollYProgress} />
        </section>

        {/* Section 2: Manifesto / Content */}
        <section className="min-h-screen w-full flex flex-col md:flex-row border-b border-stark/20 bg-void/80 backdrop-blur-sm relative">
           <div className="w-full md:w-1/2 p-12 border-r border-stark/20 flex flex-col justify-center">
              <h2 className="text-6xl md:text-8xl font-bold uppercase leading-[0.85] mb-12">
                Drop The <br/> Weight
              </h2>
              <p className="font-mono text-sm md:text-base max-w-md text-stark/70 mb-8">
                // SYSTEM ALERT: GRAVITY DISABLED
                <br/><br/>
                Conventional design is heavy. It is burdened by expectations, rounded corners, and soft shadows. We stripped the hull. We ejected the cargo.
                <br/><br/>
                What remains is pure velocity.
              </p>
              
              <div className="mt-12">
                 <RepulsiveButton text="INITIATE LAUNCH" />
              </div>
           </div>

           <div className="w-full md:w-1/2 p-12 flex flex-col justify-between font-mono text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-stark/30 p-4 h-32 flex flex-col justify-between hover:bg-stark hover:text-void transition-colors duration-300">
                   <span>MODULE_A</span>
                   <span>STATUS: FLOATING</span>
                </div>
                <div className="border border-stark/30 p-4 h-32 flex flex-col justify-between hover:bg-stark hover:text-void transition-colors duration-300">
                   <span>MODULE_B</span>
                   <span>STATUS: UNTETHERED</span>
                </div>
                <div className="border border-stark/30 p-4 h-32 flex flex-col justify-between hover:bg-stark hover:text-void transition-colors duration-300 col-span-2">
                   <span>SYSTEM DIAGNOSTIC</span>
                   <span className="text-right">ALL SYSTEMS NOMINAL</span>
                </div>
              </div>
              
              <motion.div style={{ y: yBackend }} className="mt-auto border-t border-stark/30 pt-4">
                 <h3 className="text-4xl font-bold mb-2">0.00 G</h3>
                 <p className="opacity-50">ACCELERATION CONSTANT</p>
              </motion.div>
           </div>
        </section>

      </main>

      {/* Footer / Marquee */}
      <div className="fixed bottom-0 left-0 w-full z-50 bg-void border-t border-stark">
        <Marquee />
      </div>
    </div>
  );
};

export default App;