
import React from 'react';
import { PageId } from './types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const TOCPage: React.FC<Props> = ({ onNavigate }) => {
  const sections = [
    { 
      id: PageId.PRODUCTS, 
      title: 'Products', 
      icon: 'fa-box-open', 
      desc: 'Lineup & USPs'
    },
    { 
      id: PageId.SHOOTING, 
      title: 'Shooting', 
      icon: 'fa-camera-retro', 
      desc: 'Style & Angles'
    },
    { 
      id: PageId.POSTING, 
      title: 'Posting', 
      icon: 'fa-share-nodes', 
      desc: 'Brand Rules'
    }
  ];

  return (
    <div className="h-screen p-4 flex flex-col bg-white relative overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-blue-50/40 rounded-full blur-[80px] -z-10"></div>

      {/* Return Navigation */}
      <div className="pt-2 px-2 flex justify-start">
        <button 
          onClick={() => onNavigate(PageId.COVER)} 
          className="group flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[10px] group-hover:bg-blue-600 group-hover:text-white transition-all">
            <i className="fas fa-arrow-left"></i>
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest">Return</span>
        </button>
      </div>

      {/* Header */}
      <div className="mt-4 mb-2 text-center shrink-0">
        <h1 className="text-lg font-black text-slate-900 tracking-tighter uppercase">
          Campaign <span className="text-blue-600">Menu</span>
        </h1>
        <div className="w-6 h-0.5 bg-blue-600 mx-auto mt-0.5 rounded-full"></div>
      </div>

      {/* Main Container */}
      <div className="flex-grow flex items-center justify-center overflow-hidden">
        <div className="flex flex-col gap-3 items-center justify-center w-full">
          {sections.map((section) => (
            <button 
              key={section.id} 
              onClick={() => onNavigate(section.id)} 
              className="group flex items-center p-4 bg-slate-50 border border-slate-200 rounded-2xl transition-all duration-300 hover:border-blue-400 hover:shadow-lg hover:bg-white hover:-translate-y-0.5 active:scale-95 text-left overflow-hidden shadow-sm"
              style={{ width: '300px', height: '125px' }}
            >
              {/* Left Side: Icon */}
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl shrink-0 transition-transform group-hover:scale-110">
                <i className={`fas ${section.icon}`}></i>
              </div>

              {/* Right Side: Text Content */}
              <div className="ml-4 flex flex-col justify-center overflow-hidden">
                <h3 className="text-base font-black text-slate-900 uppercase tracking-tighter leading-tight group-hover:text-blue-600 transition-colors">
                  {section.title}
                </h3>
                <p className="text-slate-400 font-bold text-[8px] uppercase tracking-widest mt-0.5">
                  {section.desc}
                </p>
                <div className="mt-1 text-blue-600 opacity-30 group-hover:opacity-100 transition-opacity">
                   <i className="fas fa-arrow-right text-[9px]"></i>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer - REMOVED uppercase to respect CamelCase brand name */}
      <div className="mt-2 mb-4 flex flex-col items-center gap-1 shrink-0">
        <button 
          onClick={() => onNavigate(PageId.APPENDIX)} 
          className="text-[8px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors flex items-center gap-1"
        >
          Appendix <i className="fas fa-chevron-right text-[6px]"></i>
        </button>
        <p className="text-[6px] font-bold text-slate-300 tracking-[0.3em]">
          JisuLife 2026
        </p>
      </div>
    </div>
  );
};

export default TOCPage;
