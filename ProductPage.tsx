
import React, { useState } from 'react';
import { PageId } from './types';

// ==========================================
// 💡 Updated Product Data Structure
// Each feature now has a main text and a detailed sub-text
// ==========================================
const PRODUCTS_DATA = [
  {
    id: 'p4',
    name: 'Ultra1',
    fullName: 'Handheld Fan Ultra1',
    image: 'https://jisulife.com/cdn/shop/files/handheldfanultra1-main_1.jpg?v=1693982945&width=713',
    isNew: false, 
    usp: ['Geek Style', 'Strong Wind'],
    features: [
      { 
        text: 'Aluminum alloy body with ambient lights', 
        subText: 'Engineered with aerospace-grade materials for ultimate durability.' 
      },
      { 
        text: '100-level stepless control', 
        subText: 'Precision scroll wheel allows for tailored airflow matching your mood.' 
      },
      { 
        text: 'Airflow up to 19m/s', 
        subText: 'Turbo-charged wind power that feels like a concentrated storm.' 
      }
    ]
  },
  {
    id: 'p5',
    name: 'Pro1S',
    fullName: 'Handheld Fan Pro1 & Pro1S',
    image: 'https://jisulife.com/cdn/shop/files/pro1s-2025-main_3.jpg?v=1747214652&width=713',
    isNew: false, 
    usp: ['Strong Wind', '100-Speed'],
    features: [
      { 
        text: 'Three-phase brushless motor', 
        subText: 'Delivering 9.0 m/s high-velocity airflow with near-silent operation.' 
      },
      { 
        text: '1–100 speed adjustment', 
        subText: 'Real-time digital status tracking for intelligent power management.' 
      },
      { 
        text: '19.5h battery life', 
        subText: 'Massive energy density ensures all-day relief from the heat.' 
      }
    ]
  },
  {
    id: 'p6',
    name: 'Life9',
    fullName: 'Life9 Handheld Fan',
    image: 'https://cdn.shopify.com/s/files/1/0515/4478/5047/files/Life9-main_8.jpg?v=1712110321&width=1400',
    isNew: true,
    usp: ['Minimalist', 'Pocket Size'],
    features: [
      { 
        text: 'Feather-light weight', 
        subText: 'The perfect EDC (Every Day Carry) item that fits in any pocket.' 
      },
      { 
        text: 'Powerful 5-blade system', 
        subText: 'Optimized aerodynamics for a smooth, wide-angle cooling breeze.' 
      },
      { 
        text: 'Silent operation', 
        subText: 'Engineered for peace, perfect for libraries, offices, or study rooms.' 
      }
    ]
  }
];

interface Props {
  onNavigate: (page: PageId) => void;
}

const ProductPage: React.FC<Props> = ({ onNavigate }) => {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const selectedProduct = PRODUCTS_DATA.find(p => p.id === selectedProductId);
  const sortedProducts = [...PRODUCTS_DATA].sort((a, b) => Number(b.isNew) - Number(a.isNew));

  if (!selectedProductId || !selectedProduct) {
    return (
      <div className="p-4 md:p-8 bg-white min-h-screen relative overflow-hidden font-sans">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-full blur-[60px] -z-10 opacity-30"></div>
        <div className="mb-6 flex justify-start">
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
        <div className="mb-8 flex justify-between items-end">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-[1px] bg-blue-600"></span>
              <span className="text-blue-600 font-black uppercase tracking-widest text-[7px]">Series 2026</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">Lineup</h1>
          </div>
          <button onClick={() => onNavigate(PageId.TOC)} className="bg-slate-50 text-slate-400 p-2.5 rounded-xl hover:text-blue-600">
            <i className="fas fa-grid-2 text-xs"></i>
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {sortedProducts.map((product) => (
            <div key={product.id} onClick={() => setSelectedProductId(product.id)} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden flex flex-col items-center justify-between p-2 transition-all hover:border-blue-200 hover:shadow-md active:scale-95">
                {product.isNew && <div className="absolute top-1.5 left-1.5 z-10 bg-blue-600 text-white px-1.5 py-0.5 rounded-md text-[5px] font-black uppercase">NEW</div>}
                <div className="flex-grow flex items-center justify-center p-1 w-full">
                   <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="w-full text-center pb-1">
                  <h3 className="text-[8px] font-black text-slate-900 uppercase tracking-tighter truncate group-hover:text-blue-600">{product.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 p-4 bg-blue-600 rounded-2xl text-center text-white relative overflow-hidden shadow-lg">
          <h3 className="text-[10px] font-black uppercase tracking-tighter italic">Tap for Details</h3>
          <p className="text-blue-100 text-[7px] font-bold uppercase tracking-widest mt-0.5 opacity-80">Explore Technical Specs</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white min-h-screen animate-in fade-in slide-in-from-right-4 duration-500 font-sans">
      <div className="mb-8 flex justify-between items-center">
        <button onClick={() => setSelectedProductId(null)} className="group flex items-center gap-2 text-blue-600">
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-[10px]">
            <i className="fas fa-arrow-left"></i>
          </div>
          <span className="text-[8px] font-black uppercase tracking-[0.2em]">Return</span>
        </button>
        <div className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
           <span className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Detail</span>
        </div>
      </div>

      <div className="space-y-10">
        <div className="aspect-square bg-white rounded-3xl p-6 flex items-center justify-center shadow-sm border border-slate-50">
          <img src={selectedProduct.image} alt={selectedProduct.fullName} className="w-full h-full object-contain mix-blend-multiply scale-110" />
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <span className="text-[7px] font-black text-blue-600 uppercase tracking-[0.3em] bg-blue-50 px-2 py-0.5 rounded">2026 Flagship</span>
            {/* REMOVED uppercase to respect code data casing */}
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-none">{selectedProduct.fullName}</h2>
            <div className="flex flex-wrap gap-2">
              {selectedProduct.usp.map((u, i) => (
                /* REMOVED uppercase to respect code data casing */
                <span key={i} className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[7px] font-black tracking-widest">{u}</span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-100 pb-1">Core Performance</h3>
            <div className="space-y-6">
              {selectedProduct.features.map((feature, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-black text-xs">
                      {i + 1}
                    </div>
                    <p className="text-slate-700 font-bold text-xs leading-tight flex items-center">
                      {feature.text}
                    </p>
                  </div>
                  {/* 💡 Sub-description line under each point */}
                  <div className="pl-12 flex items-center gap-2">
                    <span className="text-blue-500 text-[10px]">•</span>
                    <p className="text-slate-500 text-[9px] font-black italic tracking-wide uppercase opacity-80">
                      {feature.subText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-50">
          <button onClick={() => onNavigate(PageId.SHOOTING)} className="w-full bg-slate-900 rounded-2xl p-5 text-left flex items-center justify-between group overflow-hidden relative">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-600/20 blur-xl rounded-full"></div>
            <div className="space-y-1 text-white">
              <h4 className="text-sm font-black uppercase tracking-tighter">Shooting Advice</h4>
              <p className="text-slate-400 text-[8px] font-bold uppercase tracking-widest">Discovery 2026 Aesthetics</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-xs group-hover:bg-blue-600 transition-colors">
              <i className="fas fa-chevron-right"></i>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
