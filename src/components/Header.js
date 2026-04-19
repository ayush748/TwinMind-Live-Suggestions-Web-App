import { useLayoutEffect, useRef } from 'react';
import { Settings, Download, BrainCircuit } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import gsap from 'gsap';

export default function Header({ onOpenSettings }) {
  const { exportSession } = useApp();
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".header-item", {
        y: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.out"
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  return (
    <header className="h-16 glass flex items-center justify-between px-6 z-50 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-tertiary/5 opacity-30 pointer-events-none" />
      
      <div className="flex items-center gap-3">
        <div className="header-item w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/40 shadow-[0_0_20px_rgba(82,255,184,0.15)] glow-primary">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div className="header-item">
          <h1 className="text-xl font-bold tracking-tight">
            Twin<span className="text-primary glow-primary">Mind</span>
          </h1>
          <div className="flex items-center gap-2 mt-[-2px]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse shadow-[0_0_8px_var(--primary)]" />
            <p className="technical-readout text-[8px] opacity-60">System Active</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={exportSession}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-background transition-all hover:bg-primary/90 text-sm font-bold shadow-[0_0_20px_var(--primary-glow)] hover:scale-105 active:scale-95 z-50 pointer-events-auto"
        >
          <Download size={16} className="text-background" />
          <span>Export Session</span>
        </button>
        <button 
          onClick={onOpenSettings}
          className="header-item w-10 h-10 flex items-center justify-center rounded-xl bg-surface-high hover:bg-surface-highest transition-all border border-outline-v hover:border-primary/30"
        >
          <Settings size={20} className="hover:rotate-90 transition-transform duration-500" />
        </button>
      </div>
    </header>
  );
}
