
import React from 'react';
import { INITIAL_REPORTS, BANK_INFO } from '../constants';

const FinancialSection: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Donation Info */}
        <div className="lg:col-span-1 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl space-y-6">
          <h2 className="text-3xl font-bold">Dukung Pelayanan Kami</h2>
          <p className="text-slate-400 text-sm italic">"Saat ini seluruh program didukung sepenuhnya oleh kontribusi anggota. Kami terbuka untuk kemitraan demi memperluas dampak."</p>
          
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-2">Nomor Rekening</p>
            <h3 className="text-xl font-bold text-white mb-1">{BANK_INFO.bankName}</h3>
            <p className="text-2xl font-mono text-amber-400 mb-1">{BANK_INFO.accountNumber}</p>
            <p className="text-sm text-slate-300">a.n {BANK_INFO.accountHolder}</p>
          </div>

          <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
             <p className="text-sm text-amber-400 font-medium italic">Silahkan hubungi pengurus untuk informasi nomor rekening donasi saat ini.</p>
          </div>
        </div>

        {/* Reports */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-3xl font-black text-slate-800">Laporan Keuangan</h2>
          <div className="grid gap-4">
            {INITIAL_REPORTS.length > 0 ? (
              INITIAL_REPORTS.map(report => (
                <div key={report.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-800">{report.month}</h4>
                    <p className="text-slate-500 text-sm">{report.description}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-400 uppercase">Pemasukan</p>
                      <p className="text-lg font-bold text-emerald-600">Rp {report.income.toLocaleString('id-ID')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-400 uppercase">Pengeluaran</p>
                      <p className="text-lg font-bold text-rose-500">Rp {report.expense.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center space-y-4">
                <div className="text-4xl">📊</div>
                <p className="text-slate-500 font-medium italic">Belum ada laporan keuangan yang diterbitkan untuk saat ini.</p>
              </div>
            )}
          </div>
          <p className="text-slate-400 text-xs italic">* Laporan keuangan akan diperbarui secara berkala oleh tim bendahara komunitas.</p>
        </div>
      </div>
    </div>
  );
};

export default FinancialSection;
