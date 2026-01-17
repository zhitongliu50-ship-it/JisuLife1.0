
import React from 'react';
import { PageId } from './types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const AppendixPage: React.FC<Props> = ({ onNavigate }) => {
  const updates = [
    { name: "Handheld Fan Ultra1", status: "New", date: "Jan 2026" },
    { name: "Portable Neck Fan Life9", status: "Coming Soon", date: "Mar 2026" },
    { name: "Desktop Turbo Fan Max", status: "In Development", date: "Q2 2026" }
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
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2">The Extra Miles</h2>
        <h1 className="text-4xl font-black text-slate-900">Appendix</h1>
      </div>

      <div className="space-y-12">
        {/* Product Update List */}
        <section className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
          <h3 className="text-xl font-black text-slate-800 mb-8 uppercase tracking-tight">Upcoming Product Updates</h3>
          <div className="space-y-4">
            {updates.map((update, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div>
                  <h4 className="font-bold text-slate-800">{update.name}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-black">{update.date}</p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                  update.status === 'New' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {update.status}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-slate-400 font-medium italic">* This list is updated live as our R&D team completes new prototypes.</p>
        </section>

        {/* Other Notes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 border border-slate-100 rounded-[2rem] space-y-4">
            <h4 className="font-black text-slate-800 uppercase text-sm tracking-widest">Brand Protection</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              All visual assets provided in the reference link are protected by copyright. Please only use them for authorized JisuLife collaborations.
            </p>
          </div>
          <div className="p-8 border border-slate-100 rounded-[2rem] space-y-4">
            <h4 className="font-black text-slate-800 uppercase text-sm tracking-widest">Feedback Loop</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              We value creator feedback! If you have suggestions for this handbook or future product features, don't hesitate to reach out.
            </p>
          </div>
        </section>

        {/* Contact info */}
        <div className="bg-blue-600 p-12 rounded-[3rem] text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full"></div>
          <h3 className="text-2xl font-black mb-4 uppercase">Let's Create Together</h3>
          <p className="text-blue-100 max-w-md mx-auto mb-8 font-medium">
            Contact your campaign manager or email us directly for sample requests and draft approvals.
          </p>
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-white text-blue-600 rounded-2xl font-black text-lg shadow-2xl">
            <i className="fas fa-envelope"></i>
            marketing@jisulife.com
          </div>
        </div>

        <div className="pt-20 text-center">
          <button 
            onClick={() => onNavigate(PageId.COVER)} 
            className="group flex flex-col items-center gap-4 mx-auto"
          >
            <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
              <i className="fas fa-arrow-up"></i>
            </div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Return to Front Cover</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppendixPage;
