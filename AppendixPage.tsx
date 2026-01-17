
import React from 'react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const AppendixPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="p-8 md:p-16 bg-white min-h-screen">
      <div className="mb-12">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Appendix</h2>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Additional Info</h1>
      </div>

      <div className="space-y-8">
        <div className="border-b border-slate-100 pb-8">
          <h3 className="text-xl font-bold mb-4">Project Timeline</h3>
          <ul className="space-y-4 text-slate-600">
            <li className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
              <span className="font-semibold text-slate-800">Briefing Recieved</span>
              <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-bold">Day 0</span>
            </li>
            <li className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
              <span className="font-semibold text-slate-800">Draft Submission</span>
              <span className="text-sm bg-slate-200 text-slate-500 px-3 py-1 rounded-full font-bold">Day 5</span>
            </li>
            <li className="flex justify-between items-center bg-slate-50 p-4 rounded-xl">
              <span className="font-semibold text-slate-800">Final Review & Post</span>
              <span className="text-sm bg-green-100 text-green-600 px-3 py-1 rounded-full font-bold">Day 10</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Contact Info</h3>
          <div className="p-6 bg-blue-600 rounded-3xl text-white">
            <p className="mb-4 text-blue-100">For urgent collaboration inquiries or technical product support, please reach out via:</p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope"></i>
                <span>marketing@jisulife.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fab fa-whatsapp"></i>
                <span>+86 123 4567 8901</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 text-center">
           <button 
             onClick={() => onNavigate(PageId.COVER)}
             className="text-slate-400 hover:text-blue-600 font-bold transition-colors"
           >
             Return to Front Cover
           </button>
        </div>
      </div>
    </div>
  );
};

export default AppendixPage;
