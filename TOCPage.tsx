
import React from 'react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const TOCPage: React.FC<Props> = ({ onNavigate }) => {
  const sections = [
    {
      id: PageId.PRODUCTS,
      title: 'Products & Lineup',
      icon: 'fa-box-open',
      items: ['Core Product Highlights', 'Latest Arrivals', 'Performance USPs']
    },
    {
      id: PageId.SHOOTING,
      title: 'Content Creation',
      icon: 'fa-camera-retro',
      items: ['Angles & Scenery', 'Visual Style Guide', 'Reference Materials']
    },
    {
      id: PageId.POSTING,
      title: 'Posting Requirements',
      icon: 'fa-share-nodes',
      items: ['Nomenclature Rules', 'Hashtag Logic', 'Cover Selection']
    }
  ];

  return (
    <div className="min-h-screen p-8 md:p-16 flex flex-col bg-slate-50">
      <div className="mb-12">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Table of Contents</h2>
        <h1 className="text-4xl font-extrabold text-slate-900">Where to go?</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-grow">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onNavigate(section.id)}
            className="flex flex-col text-left group transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-200 w-full h-full flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <i className={`fas ${section.icon} text-2xl`}></i>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-blue-600 transition-colors">
                {section.title}
              </h3>
              <ul className="space-y-3 flex-grow">
                {section.items.map((item, idx) => (
                  <li key={idx} className="text-slate-500 flex items-center space-x-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-blue-600 font-bold flex items-center space-x-2">
                <span>Navigate</span>
                <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-between items-center text-slate-400 text-sm">
        <p>JisuLife Official Creator Guide</p>
        <button onClick={() => onNavigate(PageId.APPENDIX)} className="hover:text-blue-600 font-semibold underline underline-offset-4">View Appendix</button>
      </div>
    </div>
  );
};

export default TOCPage;
