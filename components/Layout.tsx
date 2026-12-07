
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: '🏠' },
    { id: 'programs', label: 'Program', icon: '✨' },
    { id: 'community', label: 'Komunitas', icon: '👥' },
    { id: 'growth', label: 'Materi Iman', icon: '🌱' },
    { id: 'finance', label: 'Keuangan', icon: '💰' },
    { id: 'journal', label: 'Jurnal & Kuis', icon: '📖' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setActiveTab('home')}>
              <div className="w-11 h-11 rounded-full overflow-hidden shadow-md ring-2 ring-amber-400/60 bg-white shrink-0">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_08.47.33_181b6392.jpeg"
                  alt="Logo Be The Light"
                  className="w-full h-full object-cover object-top translate-y-[5%] scale-[1.52]"
                />
              </div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tighter italic">
                BE THE <span className="text-amber-500">LIGHT</span>
              </h1>
            </div>

            {/* Nav Links */}
            <nav className="flex items-center gap-1 md:gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0 w-full md:w-auto justify-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`
                    flex items-center gap-2 px-3 md:px-5 py-2.5 rounded-2xl transition-all duration-300 whitespace-nowrap font-bold text-sm md:text-base
                    ${activeTab === item.id 
                      ? 'bg-amber-500 text-white shadow-md shadow-amber-200 scale-105' 
                      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }
                  `}
                >
                  <span className="text-lg md:text-xl">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Bible Link Desktop */}
            <div className="hidden lg:block shrink-0">
              <a 
                href="https://www.bible.com/id/bible/306/GEN.1.TB" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg"
              >
                <span>📖</span>
                <span>ALKITAB</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </div>
      </main>

      {/* Footer Mobile Alkitab Link */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-max">
        <a 
          href="https://www.bible.com/id/bible/306/GEN.1.TB" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-slate-900 text-white flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl font-black tracking-widest text-xs hover:scale-110 transition-transform active:scale-95 whitespace-nowrap"
        >
          <span>📖</span> BACA ALKITAB ONLINE
        </a>
      </div>
    </div>
  );
};

export default Layout;
