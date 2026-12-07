
import React from 'react';
import { PROGRAMS } from '../constants';

const ProgramSection: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight mb-4 uppercase italic">Program Unggulan</h2>
        <p className="text-slate-600 text-lg">Inisiatif kami untuk menghadirkan perubahan nyata melalui aksi sosial dan pelayanan rohani.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {PROGRAMS.map(program => (
          <div key={program.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-amber-400 hover:shadow-xl transition-all group">
            <div className="text-5xl mb-6 group-hover:scale-110 transition-transform inline-block">{program.icon}</div>
            <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight">{program.title}</h3>
            <p className="text-slate-600 leading-relaxed font-medium">{program.desc}</p>
            <div className="mt-6">
               <button className="text-amber-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Lihat Info Kegiatan <span>→</span>
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramSection;
