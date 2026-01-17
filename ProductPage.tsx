
import React from 'react';
import { PageId, Product } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
}

const ProductPage: React.FC<Props> = ({ onNavigate }) => {
  const products: Product[] = [
    {
      id: 'p1',
      name: 'Handheld Fan Pro1 S',
      image: 'https://picsum.photos/seed/fan1/600/600',
      usp: ['World\'s 1st 100-speed Turbo Fan', 'Ultra-long 15h Battery Life'],
      features: ['Aircraft-grade aluminum', 'Silent brushless motor', 'Digital speed display']
    },
    {
      id: 'p2',
      name: 'Portable Neck Fan Life7',
      image: 'https://picsum.photos/seed/fan2/600/600',
      usp: ['360° Surround Cooling', 'Ergonomic Wearable Design'],
      features: ['Bladeless safety', 'Lightweight build', 'Type-C Fast charging']
    },
    {
      id: 'p3',
      name: 'Ultra-Slim Pocket Fan',
      isNew: true,
      image: 'https://picsum.photos/seed/fan3/600/600',
      usp: ['Card-size Portability', 'Powerful Dual-core Wind'],
      features: ['Fits in your pocket', 'Minimalist aesthetics', 'Perfect for travel']
    }
  ];

  return (
    <div className="p-8 md:p-16 bg-white min-h-screen">
      <div className="mb-12">
        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Section 01</h2>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Product Lineup</h1>
        <p className="text-slate-500 max-w-xl">
          Discover our core heroes and upcoming innovations. Every JisuLife product is engineered for style and performance.
        </p>
      </div>

      <div className="space-y-24">
        {products.map((p, idx) => (
          <div key={p.id} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
            <div className="w-full md:w-1/2 relative">
              {p.isNew && (
                <div className="absolute top-4 left-4 z-10 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
                  New Arrival
                </div>
              )}
              <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-inner border border-slate-100">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover mix-blend-multiply opacity-90" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <p className="text-slate-300 text-sm font-medium italic">[Your Image Here]</p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <h3 className="text-3xl font-black text-slate-800">{p.name}</h3>
              
              <div className="space-y-4">
                <h4 className="font-bold text-blue-600 uppercase text-xs tracking-wider">Core USPs</h4>
                <div className="space-y-2">
                  {p.usp.map((u, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-blue-50 p-3 rounded-xl border border-blue-100">
                      <i className="fas fa-check-circle text-blue-500"></i>
                      <span className="font-semibold text-slate-700">{u}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-400 uppercase text-xs tracking-wider">Key Features</h4>
                <ul className="grid grid-cols-2 gap-2">
                  {p.features.map((f, i) => (
                    <li key={i} className="text-slate-500 text-sm flex items-center space-x-2">
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 bg-slate-900 rounded-3xl text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl rounded-full"></div>
        <h3 className="text-2xl font-bold mb-4">Coming Soon...</h3>
        <p className="text-slate-400 mb-8">Stay tuned for more innovative cooling tech. This brief is continuously updated.</p>
        <div className="inline-block px-6 py-2 border border-slate-700 rounded-full text-sm font-semibold text-slate-300">
          Last Updated: Dec 2024
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
