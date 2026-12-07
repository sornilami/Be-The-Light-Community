
import React, { useState } from 'react';
import { INITIAL_GROWTH_MATERIALS } from '../constants';
import { GrowthMaterial } from '../types';

const GrowthMaterials: React.FC = () => {
  const [materials, setMaterials] = useState<GrowthMaterial[]>(INITIAL_GROWTH_MATERIALS);
  const [isWriting, setIsWriting] = useState(false);
  const [newMaterial, setNewMaterial] = useState({ title: '', category: 'Disiplin Rohani', content: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMaterial.title || !newMaterial.content) return;

    const material: GrowthMaterial = {
      id: Date.now().toString(),
      ...newMaterial,
      author: 'Anggota Be The Light',
      date: new Date().toISOString().split('T')[0]
    };

    setMaterials([material, ...materials]);
    setNewMaterial({ title: '', category: 'Disiplin Rohani', content: '' });
    setIsWriting(false);
  };

  const categories = ['Disiplin Rohani', 'Pelayanan', 'Karakter Kristus', 'Alkitabiah', 'Kesaksian'];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Materi Pertumbuhan Iman</h2>
          <p className="text-slate-500 mt-2">Materi praktis untuk mendewasakan kerohanian kita, dari anggota untuk anggota.</p>
        </div>
        <button 
          onClick={() => setIsWriting(!isWriting)}
          className={`px-8 py-4 rounded-full font-black shadow-xl transition-all flex items-center gap-3 ${
            isWriting ? 'bg-slate-200 text-slate-800' : 'bg-amber-500 text-white hover:bg-amber-600'
          }`}
        >
          {isWriting ? '✕ Batal Menulis' : '📝 Tulis Materi Baru'}
        </button>
      </div>

      {isWriting && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border-2 border-amber-100 space-y-6 animate-fadeIn">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Judul Materi</label>
              <input 
                placeholder="Contoh: Pentingnya Kesabaran" 
                className="w-full p-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-amber-400 outline-none transition-all font-bold"
                value={newMaterial.title}
                onChange={e => setNewMaterial({...newMaterial, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Kategori</label>
              <select 
                className="w-full p-4 rounded-2xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-amber-400 outline-none transition-all font-bold"
                value={newMaterial.category}
                onChange={e => setNewMaterial({...newMaterial, category: e.target.value})}
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Isi Materi</label>
            <textarea 
              placeholder="Tuliskan materi praktis Anda di sini..." 
              className="w-full p-6 rounded-3xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-amber-400 outline-none transition-all min-h-[250px] leading-relaxed"
              value={newMaterial.content}
              onChange={e => setNewMaterial({...newMaterial, content: e.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black text-lg hover:bg-slate-800 shadow-2xl transition-all">
            Publikasikan Materi
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {materials.map(item => (
          <div key={item.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-amber-100 text-amber-600 text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest">
                {item.category}
              </span>
              <span className="text-slate-400 text-xs font-bold">{item.date}</span>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4 tracking-tight group-hover:text-amber-500 transition-colors">
              {item.title}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8 flex-1 line-clamp-6 italic">
              "{item.content}"
            </p>
            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                  BL
                </div>
                <span className="text-sm font-bold text-slate-500">{item.author}</span>
              </div>
              <button className="text-amber-500 font-black text-sm uppercase tracking-widest hover:underline">
                Baca Selengkapnya
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrowthMaterials;
