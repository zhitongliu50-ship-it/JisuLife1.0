
import React from 'react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const CoverPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-center p-8 blue-gradient relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 border-2 border-white rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
        <div className="absolute bottom-40 right-10 w-48 h-48 border border-white rounded-full animate-pulse"></div>
      </div>

      <div className="z-10 w-full max-w-3xl px-4">
        <div className="mb-12 inline-block">
          <div className="bg-white/10 backdrop-blur-xl px-8 py-3 rounded-2xl border border-white/20 shadow-xl">
             <span className="text-4xl font-black tracking-tighter text-white">JisuLife</span>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter">
          CREATOR<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-white opacity-90">HANDBOOK</span>
        </h1>

        <div className="w-24 h-1.5 bg-white mx-auto mb-8 rounded-full"></div>

        <p className="text-xl md:text-2xl text-blue-50 font-medium mb-12 max-w-xl mx-auto leading-relaxed">
          The ultimate guide to creating premium, high-impact content for the world's leading cooling technology brand.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNavigate(PageId.TOC)}
            className="w-full md:w-auto bg-white text-blue-600 px-12 py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-3"
          >
            <span>ENTER PORTAL</span>
            <i className="fas fa-arrow-right text-sm"></i>
          </button>
          <div className="text-white/50 text-xs font-bold tracking-widest uppercase md:ml-4">
            Version 2.4 | Global Campaign
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 text-white/40 text-[10px] tracking-[0.2em] uppercase font-bold">
        Established in 2016 • Designed for Modern Lifestyle
      </div>
    </div>
  );
};

export default CoverPage;
