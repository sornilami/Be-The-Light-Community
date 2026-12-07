
import React, { useState } from 'react';
import { INITIAL_MEMBERS } from '../constants';

const MemberSection: React.FC = () => {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [showUpload, setShowUpload] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: '', testimony: '', photo: '' });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.testimony) return;
    
    const member = {
      ...newMember,
      id: Date.now().toString(),
      photoUrl: newMember.photo || 'https://picsum.photos/seed/default/200/200'
    };
    setMembers([member, ...members]);
    setNewMember({ name: '', role: '', testimony: '', photo: '' });
    setShowUpload(false);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">Keluarga Be The Light</h2>
          <p className="text-slate-500 mt-2">Mereka yang berkomitmen untuk menjadi terang.</p>
        </div>
        <button 
          onClick={() => setShowUpload(!showUpload)}
          className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
        >
          {showUpload ? 'Batal' : 'Join Komunitas'} <span>+</span>
        </button>
      </div>

      {showUpload && (
        <form onSubmit={handleUpload} className="bg-amber-50 p-8 rounded-3xl border-2 border-amber-200 space-y-4 animate-fadeIn">
          <div className="grid md:grid-cols-2 gap-4">
            <input 
              placeholder="Nama Lengkap" 
              className="p-4 rounded-xl border bg-white focus:ring-2 focus:ring-amber-400 outline-none"
              value={newMember.name}
              onChange={e => setNewMember({...newMember, name: e.target.value})}
            />
            <input 
              placeholder="Peran/Pekerjaan" 
              className="p-4 rounded-xl border bg-white focus:ring-2 focus:ring-amber-400 outline-none"
              value={newMember.role}
              onChange={e => setNewMember({...newMember, role: e.target.value})}
            />
          </div>
          <textarea 
            placeholder="Tuliskan Kesaksian Hidup Anda..." 
            className="w-full p-4 rounded-xl border bg-white focus:ring-2 focus:ring-amber-400 outline-none min-h-[100px]"
            value={newMember.testimony}
            onChange={e => setNewMember({...newMember, testimony: e.target.value})}
          />
          <div className="flex items-center gap-4">
            <input 
              type="file" 
              className="hidden" 
              id="photo-upload" 
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) {
                  const url = URL.createObjectURL(file);
                  setNewMember({...newMember, photo: url});
                }
              }}
            />
            <label htmlFor="photo-upload" className="bg-white border-2 border-dashed border-amber-300 p-4 rounded-xl cursor-pointer hover:bg-amber-100 transition-all text-sm font-bold text-amber-600">
              📸 Upload Foto Anggota
            </label>
            <button type="submit" className="flex-1 bg-amber-500 text-white p-4 rounded-xl font-bold hover:bg-amber-600 shadow-lg">Simpan & Bagikan</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map(member => (
          <div key={member.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all group overflow-hidden border border-slate-100">
            <div className="relative h-64">
              <img src={member.photoUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={member.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h4 className="text-xl font-bold">{member.name}</h4>
                <p className="text-amber-400 text-sm font-bold uppercase tracking-widest">{member.role}</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-slate-600 italic leading-relaxed line-clamp-4">"{member.testimony}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemberSection;
