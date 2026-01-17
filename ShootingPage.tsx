
import React from 'react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const ShootingPage: React.FC<Props> = ({ onNavigate }) => {
  const suggestions = [
    {
      title: 'Macro Details',
      desc: 'Capture the premium texture of the materials and the precision of the air outlets.',
      icon: 'fa-magnifying-glass'
    },
    {
      title: 'Lifestyle Scenarios',
      desc: 'Commuting, office desk, outdoor hiking, or music festivals are perfect backdrops.',
      icon: 'fa-sun'
    },
    {
      title: 'Aesthetic Styling',
      desc: 'Keep the palette clean, modern, and high-fashion. Minimalist backgrounds work best.',
      icon: 'fa-palette'
    },
    {
      title: 'Highlight Specs',
      desc: 'Demonstrate the 100-speed scroll wheel or the digital display during usage.',
      icon: 'fa-bolt'
    }
  ];

  return (
    <div className="p-8 md:p-16 bg-white min-h-screen">
      <div className="mb-12">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Section 02</h2>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Shooting Content</h1>
        <p className="text-slate-500 max-w-xl">
          Visuals should reflect the "Tech-Aesthetic" DNA of JisuLife. High-quality, bright, and authentic.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {suggestions.map((s, idx) => (
          <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all border-l-4 border-l-blue-600">
            <div className="text-blue-600 mb-4">
              <i className={`fas ${s.icon} text-xl`}></i>
            </div>
            <h3 className="text-xl font-bold mb-2 text-slate-800">{s.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl font-black text-slate-800 flex items-center space-x-3">
          <i className="fas fa-exclamation-triangle text-amber-500"></i>
          <span>Golden Rules</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
            <h4 className="font-bold text-green-700 mb-2">DOs</h4>
            <ul className="text-sm text-green-800 space-y-2">
              <li className="flex items-start space-x-2">
                <i className="fas fa-plus-circle mt-1"></i>
                <span>Highlight portability and noiseless operation.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-plus-circle mt-1"></i>
                <span>Focus on "Professional Cooling Technology".</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-plus-circle mt-1"></i>
                <span>Use soft natural lighting where possible.</span>
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
            <h4 className="font-bold text-red-700 mb-2">DONTs</h4>
            <ul className="text-sm text-red-800 space-y-2">
              <li className="flex items-start space-x-2">
                <i className="fas fa-minus-circle mt-1"></i>
                <span>DO NOT compare JisuLife with other brands directly.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-minus-circle mt-1"></i>
                <span>Avoid messy or chaotic shooting environments.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-minus-circle mt-1"></i>
                <span>No aggressive sales-heavy slogans.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-blue-600 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between text-white">
        <div className="mb-4 md:mb-0">
          <h4 className="text-xl font-bold">Reference Material</h4>
          <p className="text-blue-100 text-sm">Download inspiration boards and official b-roll.</p>
        </div>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold flex items-center space-x-2 hover:bg-blue-50 transition-colors">
          <i className="fas fa-link"></i>
          <span>Asset Link</span>
        </button>
      </div>
    </div>
  );
};

export default ShootingPage;
