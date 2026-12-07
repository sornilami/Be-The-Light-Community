
import React, { useState } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import ProgramSection from './components/ProgramSection';
import MemberSection from './components/MemberSection';
import FinancialSection from './components/FinancialSection';
import BibleTools from './components/BibleTools';
import GrowthMaterials from './components/GrowthMaterials';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero />;
      case 'programs':
        return <ProgramSection />;
      case 'community':
        return <MemberSection />;
      case 'growth':
        return <GrowthMaterials />;
      case 'finance':
        return <FinancialSection />;
      case 'journal':
        return <BibleTools />;
      default:
        return <Hero />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="animate-fadeIn">
        {renderContent()}
        
        {/* Universal Footer section for context */}
        <div className="mt-24 pt-12 border-t border-slate-200 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full overflow-hidden shadow-md ring-2 ring-amber-400/50 bg-white">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_08.47.33_181b6392.jpeg"
              alt="Logo Be The Light Community"
              className="w-full h-full object-cover object-top translate-y-[5%] scale-[1.52]"
            />
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase mb-4">Be The Light Community</p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-amber-100 hover:text-amber-500 transition-all">FB</a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-amber-100 hover:text-amber-500 transition-all">IG</a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-amber-100 hover:text-amber-500 transition-all">YT</a>
          </div>
          <p className="text-xs text-slate-400 font-bold">© 2024 BE THE LIGHT — MATIUS 5:16</p>
        </div>
      </div>
    </Layout>
  );
};

export default App;
