
import React from 'react';
import { BIBLE_VERSE_HERO, VISI, MISI } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Verse Section */}
      <div className="relative min-h-[500px] rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center">
        <img 
          src="https://picsum.photos/seed/light/1200/800" 
          className="absolute inset-0 w-full h-full object-cover filter brightness-50"
          alt="Christian Background"
        />
        <div className="relative z-10 w-full min-h-[500px] bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-center items-center text-center p-8">
          <div className="max-w-2xl text-white flex flex-col items-center">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-2xl ring-4 ring-amber-400/80 bg-white mb-5">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_08.47.33_181b6392.jpeg"
                alt="Logo Be The Light - Matius 5:16"
                className="w-full h-full object-cover object-top translate-y-[5%] scale-[1.52]"
              />
            </div>
            <span className="text-amber-400 font-bold tracking-widest uppercase mb-3 block">Ayat Utama</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-6 bible-verse italic leading-relaxed">
              "{BIBLE_VERSE_HERO.text}"
            </h2>
            <p className="text-amber-400 font-bold text-xl">{BIBLE_VERSE_HERO.reference}</p>
          </div>
        </div>
      </div>

      {/* Visi Misi */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-transform hover:scale-[1.01]">
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-amber-500">◈</span> VISI
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">"{VISI}"</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-transform hover:scale-[1.01]">
          <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-amber-500">◈</span> MISI
          </h3>
          <ul className="space-y-3">
            {MISI.map((m, idx) => (
              <li key={idx} className="flex gap-3 text-slate-600">
                <span className="font-bold text-amber-500">{idx + 1}.</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Hero;
