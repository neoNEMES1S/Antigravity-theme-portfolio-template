import React from 'react';

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 border-b border-stark bg-void mix-blend-difference text-stark">
      <div className="text-xl font-bold tracking-tighter">
        ZERO-G <span className="text-xs font-mono align-top ml-1">v.1.0</span>
      </div>
      
      <div className="hidden md:flex space-x-8 font-mono text-xs tracking-widest">
        <a href="#" className="hover:underline decoration-1 underline-offset-4">MISSION</a>
        <a href="#" className="hover:underline decoration-1 underline-offset-4">PAYLOAD</a>
        <a href="#" className="hover:underline decoration-1 underline-offset-4">CONTACT</a>
      </div>

      <div className="w-4 h-4 bg-stark animate-pulse"></div>
    </nav>
  );
};