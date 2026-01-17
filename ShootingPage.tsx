
import React from 'react';
import { PageId } from './types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const ShootingPage: React.FC<Props> = ({ onNavigate }) => {
  const categories = [
    {
      title: "Visual Styles",
      icon: "fa-wand-magic-sparkles",
      items: ["Tech-Aesthetic: High-end, clean, and futuristic.", "Lifestyle: Natural, warm, and authentic daily life.", "High Fashion: Minimalist backgrounds, professional lighting."]
    },
    {
      title: "Shooting Angles",
      icon: "fa-camera",
      items: ["Macro Shots: Focusing on the fine mesh and metal textures.", "Eye-Level: For direct engagement during usage.", "Flat Lay: Organized tech-setups or travel bag essentials."]
    },
    {
      title: "Perfect Scenes",
      icon: "fa-location-dot",
      items: ["Urban Commute: Subways, busy streets, crosswalks.", "Summer Vacay: Beaches, poolside, hiking trails.", "Home/Office: Minimalist desks, cozy reading corners."]
    }
  ];

  return (
    <div className="p-8 md:p-16 bg-white min-h-screen relative font-sans">
      {/* Return Navigation */}
      <div className="mb-8 flex justify-start">
        <button 
          onClick={() => onNavigate(PageId.TOC)} 
          className="group flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[10px] group-hover:bg-blue-600 group-hover:text-white transition-all">
            <i className="fas fa-arrow-left"></i>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Return</span>
        </button>
      </div>

      {/* Header */}
      <div className="mb-16">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2">Section 02</h2>
        <h1 className="text-4xl font-black text-slate-900">Shooting Advice</h1>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {categories.map((cat, i) => (
          <div key={i} className="space-y-6">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-xl">
              <i className={`fas ${cat.icon}`}></i>
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">{cat.title}</h3>
            <ul className="space-y-4">
              {cat.items.map((item, j) => (
                <li key={j} className="text-slate-500 text-sm flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Key Focus & Restrictions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-blue-600 p-10 rounded-[2.5rem] text-white">
          <h3 className="text-2xl font-black mb-6 uppercase">Focus on Highlights</h3>
          <ul className="space-y-4 text-blue-100 font-medium">
            <li className="flex items-center gap-3">
              <i className="fas fa-check-circle"></i>
              Showcase the 100-speed scroll wheel
            </li>
            <li className="flex items-center gap-3">
              <i className="fas fa-check-circle"></i>
              Demonstrate the instant cooling power
            </li>
            <li className="flex items-center gap-3">
              <i className="fas fa-check-circle"></i>
              Highlight the premium metal feel
            </li>
          </ul>
        </div>
        <div className="bg-red-50 p-10 rounded-[2.5rem] border border-red-100">
          <h3 className="text-2xl font-black text-red-700 mb-6 uppercase">The One Restriction</h3>
          <p className="text-red-900/70 font-bold italic leading-relaxed">
            "We believe in our own excellence. Please avoid any direct comparisons with other brands. Focus purely on the JisuLife user experience and technical superiority."
          </p>
        </div>
      </div>

      {/* References */}
      <div className="border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 text-center">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Need Inspiration?</h3>
        <p className="text-slate-500 mb-8">Click the link below to access our library of reference videos and mood boards.</p>
        <a 
          href="#" 
          className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-colors shadow-xl"
        >
          <i className="fas fa-external-link-alt"></i>
          Reference Materials
        </a>
      </div>

      <div className="mt-20 pt-10 border-t border-slate-100 text-center">
        <button 
          onClick={() => onNavigate(PageId.TOC)} 
          className="text-slate-400 hover:text-blue-600 font-bold transition-colors uppercase tracking-widest text-xs"
        >
          Go back to directory
        </button>
      </div>
    </div>
  );
};

export default ShootingPage;
