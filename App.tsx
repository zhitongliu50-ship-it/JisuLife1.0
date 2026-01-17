
import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import CoverPage from './CoverPage';
import TOCPage from './TOCPage';
import ProductPage from './ProductPage';
import ShootingPage from './ShootingPage';
import PostingPage from './PostingPage';
import AppendixPage from './AppendixPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(PageId.COVER);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageId.COVER: return <CoverPage onNavigate={setCurrentPage} />;
      case PageId.TOC: return <TOCPage onNavigate={setCurrentPage} />;
      case PageId.PRODUCTS: return <ProductPage onNavigate={setCurrentPage} />;
      case PageId.SHOOTING: return <ShootingPage onNavigate={setCurrentPage} />;
      case PageId.POSTING: return <PostingPage onNavigate={setCurrentPage} />;
      case PageId.APPENDIX: return <AppendixPage onNavigate={setCurrentPage} />;
      default: return <CoverPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {currentPage !== PageId.COVER && (
        <header className="fixed top-0 left-0 right-0 z-50 glass-header">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage(PageId.COVER)}>
              <div className="bg-blue-600 p-1 rounded text-white font-black text-xs">JL</div>
              <span className="font-bold text-slate-800 tracking-tight">JisuLife Portal</span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => setCurrentPage(PageId.TOC)} className={`text-sm font-semibold transition-colors ${currentPage === PageId.TOC ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}>Menu</button>
              <button onClick={() => setCurrentPage(PageId.PRODUCTS)} className={`text-sm font-semibold transition-colors ${currentPage === PageId.PRODUCTS ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}>Products</button>
              <button onClick={() => setCurrentPage(PageId.SHOOTING)} className={`text-sm font-semibold transition-colors ${currentPage === PageId.SHOOTING ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600'}`}>Creative</button>
            </nav>
          </div>
        </header>
      )}
      <main className={`max-w-5xl mx-auto shadow-sm min-h-screen bg-white ${currentPage !== PageId.COVER ? 'pt-16' : ''}`}>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
