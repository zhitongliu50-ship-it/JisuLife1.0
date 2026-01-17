
import React from 'react';
import { PageId } from './types';

// ==========================================
// 💡 Edit these values to update Posting Standards
// ==========================================
const POSTING_GUIDELINES = {
  BrandName: {
    correct: "JisuLife",
    incorrect: ["jisulife", "JISULIFE", "Jisu Life"],
    note: "Please double-check the capitalization of 'J' and 'L' before posting the video."
  },
  coverStrategy: [
    {
      title: "Style Preference",
      desc: "Bright, high-saturation, or moody-tech aesthetics.",
      note: "Keep the product prominent and centered in the frame."
    },
    {
      title: "Text Overlays",
      desc: "Use clean, bold sans-serif fonts for key hooks.",
      note: "Keywords: 'Ultimate Cooling', 'Summer Savior', 'Game Changer'."
    },
    {
      title: "Human Touch",
      desc: "Show the creator interacting with the fan naturally.",
      note: "Authentic usage shots perform 40% better in engagement."
    }
  ],
  hashtags: {
    recommended: ['#JisuLife', '#HandheldFan', '#SummerEssentials', '#TechAesthetic'],
    banned: ['#JisuLifePH', '#BudgetCooling', '#CompetitorBrand', '#KnockOff'],
    note: "• Use at least 4-5 hashtags, including general and product model hashtags."
  },
  checklist: [
    { label: "Video Length", value: "15s - 60s", note: "Focus on high-retention hooks." },
    { label: "Peak Time", value: "6PM - 9PM", note: "Post according to your local peak hours." },
    { label: "Soundtrack", value: "Trending Tech", note: "Use Lofi or energetic tech-style beats." }
  ]
};

interface Props {
  onNavigate: (page: PageId) => void;
}

const PostingPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="p-8 md:p-16 bg-white min-h-screen relative font-sans animate-in fade-in slide-in-from-right-4 duration-500">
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
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2">Section 03</h2>
        <h1 className="text-4xl font-black text-slate-900">Posting Standards</h1>
      </div>

      <div className="space-y-20">
        {/* 1. Brand Name Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xs">1</div>
            {/* Updated Heading to 'Brand Name' with a space as requested */}
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Brand Name</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2rem]">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-4">Correct Format</span>
              {/* Accessing data from POSTING_GUIDELINES.BrandName */}
              <p className="text-5xl font-black text-blue-800 tracking-tighter">
                {POSTING_GUIDELINES.BrandName.correct}
              </p>
            </div>
            <div className="p-8 bg-slate-50 border border-slate-200 rounded-[2rem] opacity-60">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Common Mistakes</span>
              <div className="flex flex-wrap gap-4 text-xl font-bold text-slate-400 line-through">
                {POSTING_GUIDELINES.BrandName.incorrect.map((name, i) => (
                  <span key={i}>{name}</span>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-[10px] text-blue-500 font-black italic tracking-wide px-4">
            • {POSTING_GUIDELINES.BrandName.note}
          </p>
        </section>

        {/* 2. Cover Selection */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xs">2</div>
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Cover Selection</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              {POSTING_GUIDELINES.coverStrategy.map((strategy, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-2xl border-l-4 border-blue-600 space-y-2">
                  <h4 className="font-black text-slate-800 text-sm uppercase">{strategy.title}</h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{strategy.desc}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-blue-500 text-[10px]">•</span>
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-tight italic">{strategy.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="aspect-[3/4] bg-slate-100 rounded-[2.5rem] border-2 border-dashed border-slate-300 flex items-center justify-center relative group overflow-hidden">
               <div className="text-center p-8">
                  <i className="fas fa-image text-4xl text-slate-300 mb-4"></i>
                  <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest leading-relaxed">Recommended Cover<br/>Ratio (9:16)</p>
               </div>
            </div>
          </div>
        </section>

        {/* 3. Hashtags */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xs">3</div>
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Hashtag Logic</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
              <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-6">Recommended List</h4>
              <div className="flex flex-wrap gap-2">
                {POSTING_GUIDELINES.hashtags.recommended.map(t => (
                  <span key={t} className="px-4 py-2 bg-white/10 hover:bg-blue-600 transition-colors rounded-full text-xs font-bold border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Banned/Avoid List</h4>
              <div className="flex flex-wrap gap-2">
                {POSTING_GUIDELINES.hashtags.banned.map(t => (
                  <span key={t} className="px-4 py-2 bg-red-50 text-red-300 rounded-full text-xs font-medium line-through border border-red-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 px-4">
            <span className="text-blue-500 text-[10px]">•</span>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-wide italic opacity-80">{POSTING_GUIDELINES.hashtags.note}</p>
          </div>
        </section>

        {/* Final Checklist */}
        <div className="bg-blue-50 p-10 md:p-12 rounded-[3rem] border border-blue-100">
           <h3 className="text-xl font-black text-blue-800 mb-8 uppercase tracking-tighter">Final Checklist</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {POSTING_GUIDELINES.checklist.map((item, i) => (
                <div key={i} className="space-y-1">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">{item.label}</span>
                  <p className="text-slate-800 font-black text-sm">{item.value}</p>
                  <p className="text-[9px] font-bold text-blue-600/60 uppercase italic tracking-tight">{item.note}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="mt-20 pt-10 border-t border-slate-100 text-center">
        <button 
          onClick={() => onNavigate(PageId.TOC)} 
          className="text-slate-400 hover:text-blue-600 font-bold transition-colors uppercase tracking-widest text-[10px]"
        >
          Return to directory
        </button>
      </div>
    </div>
  );
};

export default PostingPage;
