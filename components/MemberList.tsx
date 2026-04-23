
import React, { useState } from 'react';
import { Member, SchoolLevel, Chairperson, MemberStatus } from '../types';
import { MemberCard } from './MemberCard';
import { DEFAULT_AVATAR } from '../constants';

interface MemberListProps {
  members: Member[];
  onDelete: (id: string) => void;
  onViewCard: (member: Member) => void;
  chairperson: Chairperson;
}

export const MemberList: React.FC<MemberListProps> = ({ members, onDelete, onViewCard, chairperson }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [nipFilter, setNipFilter] = useState('');
  const [filterLevel, setFilterLevel] = useState<SchoolLevel | 'ALL'>('ALL');
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Printing states
  const [showPrintConfirm, setShowPrintConfirm] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  
  // Advanced Filter States
  const [advNuptk, setAdvNuptk] = useState('');
  const [advPhone, setAdvPhone] = useState('');

  const filteredMembers = members.filter(m => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      m.fullName.toLowerCase().includes(term) || 
      m.schoolName.toLowerCase().includes(term);
    const matchesNip = !nipFilter || (m.nip && m.nip.toLowerCase().includes(nipFilter.toLowerCase()));
    const matchesLevel = filterLevel === 'ALL' || m.level === filterLevel;
    const matchesNuptk = !advNuptk || (m.nuptk && m.nuptk.toLowerCase().includes(advNuptk.toLowerCase()));
    const matchesPhone = !advPhone || (m.phoneNumber && m.phoneNumber.includes(advPhone));
    return matchesSearch && matchesNip && matchesLevel && matchesNuptk && matchesPhone;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setNipFilter('');
    setFilterLevel('ALL');
    setAdvNuptk('');
    setAdvPhone('');
  };

  const handlePrintRequest = () => {
    if (filteredMembers.length > 0) {
      setShowPrintConfirm(true);
    }
  };

  const confirmPrint = () => {
    setShowPrintConfirm(false);
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setTimeout(() => setIsPrinting(false), 3000);
    }, 600);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      {/* Screen UI - Hidden on Print */}
      <div className="space-y-4 no-print">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-2xl font-extrabold text-[#1a2b4b]">Data Anggota</h2>
          <button 
            onClick={clearFilters}
            className="text-[10px] font-black uppercase text-red-500 tracking-widest hover:underline"
          >
            Bersihkan Filter
          </button>
        </div>
        
        <div className="relative sticky top-0 z-30 pt-1">
          <button 
            onClick={handlePrintRequest}
            disabled={filteredMembers.length === 0}
            aria-label={`Cetak ${filteredMembers.length} kartu anggota terpilih`}
            className={`w-full py-6 rounded-[32px] font-black text-xs uppercase tracking-[0.25em] shadow-2xl transition-all flex items-center justify-center gap-4 active:scale-95 group border-b-4 ${
              filteredMembers.length > 0 
                ? 'bg-gradient-to-br from-[#4338ca] via-[#6366f1] to-[#7c3aed] text-white shadow-indigo-300/60 hover:shadow-indigo-500/50 hover:-translate-y-1 border-indigo-900 ring-4 ring-indigo-50' 
                : 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed shadow-none'
            }`}
          >
            <div className={`p-2.5 rounded-2xl transition-colors ${
              filteredMembers.length > 0 ? 'bg-white/20 group-hover:bg-white/30' : 'bg-slate-100'
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-left">
              <p className="leading-none mb-1 font-black">
                {filteredMembers.length > 0 ? `CETAK ${filteredMembers.length} KARTU TERPILIH` : 'TIDAK ADA DATA UNTUK DICETAK'}
              </p>
              <p className="text-[8px] opacity-70 font-bold uppercase tracking-widest">
                {filteredMembers.length > 0 ? 'Optimal untuk Kertas A4 & Label Kartu' : 'Sesuaikan Filter Anda Di Bawah'}
              </p>
            </div>
          </button>
          
          {filteredMembers.length > 0 && (
            <div className="absolute -top-1 -right-1 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black border-4 border-white shadow-lg animate-pulse">
              {filteredMembers.length}
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-[2]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text"
                placeholder="Cari Nama / Sekolah..."
                className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border border-slate-100 shadow-sm focus:border-red-500 focus:ring-4 focus:ring-red-50/50 transition-all outline-none text-sm font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="relative flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002 2h6a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-4 0h4" />
              </svg>
              <input 
                type="text"
                placeholder="Filter NIP..."
                className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white border border-slate-100 shadow-sm focus:border-red-500 focus:ring-4 focus:ring-red-50/50 transition-all outline-none text-sm font-bold"
                value={nipFilter}
                onChange={(e) => setNipFilter(e.target.value)}
              />
            </div>
            
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)}
              aria-label="Filter Lanjutan"
              className={`p-4 rounded-2xl border transition-all flex items-center justify-center ${showAdvanced ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-100 text-slate-400 shadow-sm hover:border-slate-300'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          </div>
        </div>

        {showAdvanced && (
          <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 space-y-4 animate-in slide-in-from-top-4 fade-in duration-300">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kriteria Tambahan</p>
            <div className="grid grid-cols-1 gap-3">
              <select 
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm text-sm font-bold outline-none text-[#1a2b4b] focus:border-red-500"
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value as SchoolLevel | 'ALL')}
              >
                <option value="ALL">Semua Jenjang</option>
                <option value={SchoolLevel.SLB}>SLB (Sekolah Luar Biasa)</option>
                <option value={SchoolLevel.TK}>TK/PAUD</option>
                <option value={SchoolLevel.SD}>SD (Sekolah Dasar)</option>
                <option value={SchoolLevel.SLTP}>SLTP (SMP/MTs)</option>
                <option value={SchoolLevel.SLTA}>SLTA (SMA/MA/SMK)</option>
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input 
                  type="text"
                  placeholder="NUPTK"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-medium outline-none focus:border-red-500"
                  value={advNuptk}
                  onChange={(e) => setAdvNuptk(e.target.value)}
                />
                <input 
                  type="text"
                  placeholder="No. HP"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm text-xs font-medium outline-none focus:border-red-500"
                  value={advPhone}
                  onChange={(e) => setAdvPhone(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4 pb-12 no-print">
        <div className="flex items-center justify-between px-1">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Ditemukan: {filteredMembers.length} Anggota
          </p>
        </div>

        {filteredMembers.length > 0 ? filteredMembers.map(member => (
          <div key={member.id} className="bg-white p-4 rounded-3xl shadow-sm border border-slate-50 flex items-center justify-between group active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={member.photoUrl || DEFAULT_AVATAR} 
                  alt="" 
                  className="w-14 h-14 rounded-2xl object-cover ring-4 ring-slate-50" 
                />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-black text-white ${getLevelIconColor(member.level)}`}>
                  {member.level.substring(0, 1)}
                </div>
              </div>
              <div className="max-w-[150px]">
                <p className="font-extrabold text-slate-900 leading-tight truncate">{member.fullName}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5 truncate">{member.schoolName}</p>
                <div className="flex flex-wrap items-center gap-1 mt-1.5">
                  <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider ${getLevelColor(member.level)}`}>
                    {member.level}
                  </span>
                  {member.status === MemberStatus.PENDING && (
                    <span className="px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100 italic">
                      Menunggu Verifikasi
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex gap-1 shrink-0">
              <button 
                onClick={() => onViewCard(member)}
                className="p-2.5 text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 active:scale-90 transition-all"
                title="Lihat Kartu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-4 0h4" />
                </svg>
              </button>
              <button 
                onClick={() => onDelete(member.id)}
                className="p-2.5 text-red-600 bg-red-50 rounded-xl hover:bg-red-100 active:scale-90 transition-all"
                title="Hapus"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
               </svg>
            </div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Data tidak ditemukan</p>
          </div>
        )}
      </div>

      {showPrintConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 no-print">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setShowPrintConfirm(false)}></div>
          <div className="relative bg-white w-full max-w-[340px] rounded-[40px] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </div>
              <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Cetak Massal?</h4>
              <p className="text-xs text-slate-500 font-medium mt-2 leading-relaxed px-2">
                Anda akan mencetak <span className="text-indigo-600 font-black">{filteredMembers.length}</span> kartu anggota terpilih.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={confirmPrint}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
              >
                Ya, Mulai Cetak
              </button>
              <button 
                onClick={() => setShowPrintConfirm(false)}
                className="w-full py-4 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] hover:text-slate-600 transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {isPrinting && (
        <div className="hidden print:block print:bg-white print:p-0">
          <div className="flex flex-col gap-12 items-center">
            {filteredMembers.map(member => (
              <div key={`print-${member.id}`} className="break-inside-avoid py-8">
                <MemberCard member={member} chairperson={chairperson} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const getLevelColor = (level: SchoolLevel) => {
  switch (level) {
    case SchoolLevel.SLB: return 'bg-purple-50 text-purple-600';
    case SchoolLevel.TK: return 'bg-green-50 text-green-600';
    case SchoolLevel.SD: return 'bg-red-50 text-red-600';
    case SchoolLevel.SLTP: return 'bg-orange-50 text-orange-600';
    case SchoolLevel.SLTA: return 'bg-blue-50 text-blue-600';
    default: return 'bg-slate-100 text-slate-600';
  }
};

const getLevelIconColor = (level: SchoolLevel) => {
  switch (level) {
    case SchoolLevel.SLB: return 'bg-purple-500';
    case SchoolLevel.TK: return 'bg-green-500';
    case SchoolLevel.SD: return 'bg-red-500';
    case SchoolLevel.SLTP: return 'bg-orange-500';
    case SchoolLevel.SLTA: return 'bg-blue-500';
    default: return 'bg-slate-500';
  }
};
