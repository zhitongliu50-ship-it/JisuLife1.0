
import React from 'react';
import { PageId } from './types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const CoverPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="h-screen flex flex-col justify-between items-center text-center p-6 blue-gradient relative overflow-hidden font-sans">
      
      {/* 🌊 Refined Brand-Centric Ripple Effect (Emanating from Logo) */}
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none z-0">
        {/* All ripples now use 'border' (the thinnest 1px line) with varied opacities for depth */}
        <div className="absolute w-[100px] h-[100px] border border-white/40 rounded-full animate-[ripple_7s_infinite_0s] opacity-0"></div>
        <div className="absolute w-[100px] h-[100px] border border-white/30 rounded-full animate-[ripple_7s_infinite_1.75s] opacity-0"></div>
        <div className="absolute w-[100px] h-[100px] border border-white/20 rounded-full animate-[ripple_7s_infinite_3.5s] opacity-0"></div>
        <div className="absolute w-[100px] h-[100px] border border-white/10 rounded-full animate-[ripple_7s_infinite_5.25s] opacity-0"></div>
      </div>

      <style>{`
        @keyframes ripple {
          0% { transform: scale(0.6); opacity: 0; }
          15% { opacity: 0.5; }
          100% { transform: scale(9); opacity: 0; }
        }
      `}</style>

      {/* Top Section: Brand Identity (Clean, no frame) */}
      <div className="mt-24 z-10 animate-in fade-in slide-in-from-top-4 duration-1000">
        <span className="text-5xl md:text-6xl font-black tracking-tighter text-white italic drop-shadow-lg">
          JisuLife
        </span>
      </div>

      {/* Center Section: Core Typography */}
      <div className="z-10 w-full max-w-[340px] space-y-12 animate-in fade-in zoom-in duration-1000 delay-300">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter uppercase drop-shadow-[0_8px_15px_rgba(0,0,0,0.2)]">
            CREATOR<br/>
            <span>HANDBOOK</span>
          </h1>
          <div className="w-12 h-1 bg-white mx-auto rounded-full shadow-lg opacity-80"></div>
        </div>

        <button
          onClick={() => onNavigate(PageId.TOC)}
          className="group bg-white text-blue-600 w-full py-5 rounded-2xl font-black text-xl shadow-[0_20px_40px_rgba(0,0,0,0.25)] hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-4"
        >
          <span>ENTER</span>
          <i className="fas fa-chevron-right text-sm transition-transform group-hover:translate-x-1"></i>
        </button>
      </div>

      {/* Bottom Section: Market Positioning */}
      <div className="mb-14 z-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
        <p className="text-[11px] md:text-sm font-black text-white/90 uppercase tracking-[0.4em] italic drop-shadow-md">
          World’s Leading Mini Fan Brand
        </p>
      </div>

      {/* Background Ambience */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[140%] h-1/2 bg-blue-400/20 blur-[150px] rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1.5px,transparent_1.5px)] bg-[size:50px_50px] opacity-10"></div>
    </div>
  );
};

export default CoverPage;
