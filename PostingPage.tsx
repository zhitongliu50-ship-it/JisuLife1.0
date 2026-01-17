
import React from 'react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const PostingPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="p-8 md:p-16 bg-white min-h-screen">
      <div className="mb-12">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Section 03</h2>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Posting Standards</h1>
        <p className="text-slate-500 max-w-xl">
          Maintaining a consistent brand voice is crucial. Please follow these copy and tag guidelines carefully.
        </p>
      </div>

      <div className="space-y-12">
        {/* Text Standards */}
        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
          <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
            <i className="fas fa-font text-blue-600"></i>
            <span>Nomenclature & Casing</span>
          </h3>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1 p-4 bg-green-50 border border-green-200 rounded-xl">
              <span className="text-xs uppercase font-bold text-green-600 block mb-2">Correct Format</span>
              <p className="text-3xl font-black text-green-700">JisuLife</p>
            </div>
            <div className="flex-1 p-4 bg-red-50 border border-red-200 rounded-xl opacity-50">
              <span className="text-xs uppercase font-bold text-red-600 block mb-2">Incorrect Formats</span>
              <div className="flex flex-wrap gap-3">
                <span className="line-through text-red-700">jisulife</span>
                <span className="line-through text-red-700">JISULIFE</span>
                <span className="line-through text-red-700">Jisu Life</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500 italic">* Note: No space between 'Jisu' and 'Life'. CamelCase is mandatory.</p>
        </div>

        {/* Cover Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center space-x-2">
              <i className="fas fa-image text-blue-600"></i>
              <span>Cover Image Strategy</span>
            </h3>
            <ul className="space-y-3 text-slate-600 text-sm">
              <li className="flex items-center space-x-2">
                <i className="fas fa-star text-amber-400"></i>
                <span>Use clear, high-res portraits with the product.</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-star text-amber-400"></i>
                <span>Bright, airy colors with a focus on "Vibes".</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-star text-amber-400"></i>
                <span>Add catchy text overlay but keep it minimal.</span>
              </li>
            </ul>
          </div>
          <div className="aspect-video bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-300">
             <p className="text-slate-400 text-sm font-medium">Cover Example Preview</p>
          </div>
        </div>

        {/* Hashtag Logic */}
        <div>
          <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
            <i className="fas fa-hashtag text-blue-600"></i>
            <span>Hashtag Strategy</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400">Recommended Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['#JisuLife', '#HandheldFan', '#SummerEssential', '#CoolingExpert', '#PortableBreeze', '#TravelMustHaves'].map(tag => (
                  <span key={tag} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{tag}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400">Banned Tags</h4>
              <div className="flex flex-wrap gap-2">
                {['#CheapFan', '#BudgetCooling', '#KnockOff', '#CompetitorName'].map(tag => (
                  <span key={tag} className="bg-red-50 text-red-400 px-3 py-1 rounded-full text-xs font-medium line-through">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Extra Notes */}
        <div className="bg-blue-50 p-6 rounded-2xl">
          <h4 className="font-bold text-blue-800 mb-4 flex items-center space-x-2">
            <i className="fas fa-info-circle"></i>
            <span>Other Considerations</span>
          </h4>
          <div className="grid grid-cols-2 gap-4">
             <div className="flex flex-col">
                <span className="text-xs font-bold text-blue-600 uppercase">Video Length</span>
                <span className="text-slate-700 font-medium">15s - 45s Optimal</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs font-bold text-blue-600 uppercase">Prime Time</span>
                <span className="text-slate-700 font-medium">6PM - 9PM (Local)</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostingPage;
