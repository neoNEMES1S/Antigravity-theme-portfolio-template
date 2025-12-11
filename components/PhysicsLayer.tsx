import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, PanInfo } from 'framer-motion';
import { FloatingItem, PhysicsState } from '../types';

// Mock Data for floating elements
const ITEMS: FloatingItem[] = [
  { id: '1', type: 'text', content: 'NO GRAVITY', initialX: 10, initialY: 20, width: 200, height: 100, mass: 1 },
  { id: '2', type: 'image', content: 'https://picsum.photos/300/200', initialX: 70, initialY: 15, width: 300, height: 200, mass: 2 },
  { id: '3', type: 'code', content: 'g = 0.00', initialX: 20, initialY: 60, width: 150, height: 150, mass: 1.5 },
  { id: '4', type: 'text', content: 'VELOCITY', initialX: 60, initialY: 70, width: 250, height: 80, mass: 0.8 },
  { id: '5', type: 'code', content: 'ERROR: NULL', initialX: 80, initialY: 40, width: 180, height: 120, mass: 1.2 },
];

const FloatingCard: React.FC<{ item: FloatingItem; containerSize: { w: number, h: number } }> = ({ item, containerSize }) => {
  // Local physics state
  const [state, setState] = useState<PhysicsState>({
    x: (item.initialX / 100) * containerSize.w,
    y: (item.initialY / 100) * containerSize.h,
    vx: (Math.random() - 0.5) * 0.5, // Slow initial drift
    vy: (Math.random() - 0.5) * 0.5,
    isDragging: false
  });
  
  const controls = useAnimation();
  const reqRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  // The Physics Loop
  useEffect(() => {
    if (state.isDragging) return;

    const update = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      // Delta time in "frames" (approx 16ms)
      // const dt = (time - lastTimeRef.current) / 16; 
      lastTimeRef.current = time;

      setState(prev => {
        if (prev.isDragging) return prev;

        let { x, y, vx, vy } = prev;
        
        // Update position
        x += vx;
        y += vy;

        // Boundary bounce (simple elastic collision)
        // Damping factor 0.9 preserves most momentum but settles eventually if we wanted friction (we don't really for zero-g)
        if (x <= 0) { x = 0; vx = Math.abs(vx); }
        if (x >= containerSize.w - item.width) { x = containerSize.w - item.width; vx = -Math.abs(vx); }
        if (y <= 0) { y = 0; vy = Math.abs(vy); }
        if (y >= containerSize.h - item.height) { y = containerSize.h - item.height; vy = -Math.abs(vy); }

        return { ...prev, x, y, vx, vy };
      });

      reqRef.current = requestAnimationFrame(update);
    };

    reqRef.current = requestAnimationFrame(update);

    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [state.isDragging, containerSize, item.width, item.height]);

  // Handle Drag Throw
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Transfer drag velocity to physics velocity
    // info.velocity is in pixels per second. 
    // We want pixels per frame (approx). 
    const friction = 0.5; // Air resistance on throw
    
    setState(prev => ({
      ...prev,
      isDragging: false,
      vx: (info.velocity.x / 60) * friction,
      vy: (info.velocity.y / 60) * friction
    }));
  };

  return (
    <motion.div
      drag
      dragMomentum={false} // We handle momentum manually
      onDragStart={() => setState(prev => ({ ...prev, isDragging: true }))}
      onDragEnd={handleDragEnd}
      animate={{ x: state.x, y: state.y }}
      transition={{ type: "tween", ease: "linear", duration: 0 }} // Instant update from state
      className="absolute pointer-events-auto cursor-move group"
      style={{ width: item.width, height: item.height }}
    >
      <div className="w-full h-full border border-stark bg-void/90 backdrop-blur text-stark p-4 flex flex-col relative overflow-hidden transition-colors hover:border-alert">
        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-stark group-hover:border-alert"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-stark group-hover:border-alert"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-stark group-hover:border-alert"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-stark group-hover:border-alert"></div>

        {/* Content */}
        <div className="text-[10px] font-mono text-stark/50 mb-2 border-b border-stark/20 pb-1 flex justify-between">
            <span>OBJ_{item.id}</span>
            <span>{item.mass}KG</span>
        </div>
        
        {item.type === 'image' ? (
           <img src={item.content} alt="Zero G" className="w-full h-full object-cover grayscale contrast-125" draggable={false} />
        ) : item.type === 'code' ? (
           <div className="font-mono text-xs leading-tight text-alert/80 break-all">
              {item.content}
           </div>
        ) : (
           <div className="flex items-center justify-center h-full text-2xl font-bold uppercase text-center leading-none">
              {item.content}
           </div>
        )}
      </div>
    </motion.div>
  );
};

export const PhysicsLayer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setSize({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (size.w === 0) return <div ref={containerRef} className="w-full h-full" />;

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {ITEMS.map(item => (
        <FloatingCard key={item.id} item={item} containerSize={size} />
      ))}
    </div>
  );
};