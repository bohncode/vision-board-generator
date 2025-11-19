'use client';

import { useState, useEffect } from 'react';
import { Cpu } from 'lucide-react';

export default function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[100] bg-obsidian flex items-center justify-center transition-opacity duration-500">
        {/* Simple Futuristic Loading Animation: Neon Cyan Data Stream */}
        <div className="flex flex-col items-center">
          <div className="relative w-20 h-20">
            {/* Outer ring spin (uses the custom 'spin-slow' animation defined in tailwind.config.js) */}
            <div className="absolute inset-0 w-full h-full border-4 border-neon-cyan/50 border-t-transparent rounded-full animate-spin-slow" />
            
            {/* Inner CPU Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Cpu size={32} className="text-neon-cyan animate-pulse" />
            </div>
            
            {/* Static decorative square corners */}
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-neon-cyan" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-neon-cyan" />
          </div>
          <p className="mt-4 text-xs font-mono uppercase tracking-widest text-neon-cyan animate-pulse">
            Initializing Core Data...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}