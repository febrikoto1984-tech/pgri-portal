
import React, { useState } from 'react';
import { Certificate } from '../types';

interface CertificateVerifierProps {
  certificates: Certificate[];
  onViewDetails?: (cert: Certificate) => void;
}

export const CertificateVerifier: React.FC<CertificateVerifierProps> = ({ certificates, onViewDetails }) => {
  const [certNumber, setCertNumber] = useState('');
  const [result, setResult] = useState<Certificate | null | 'not_found'>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certNumber.trim()) return;

    setIsSearching(true);
    // Simulate a bit of network delay for effect
    setTimeout(() => {
      const found = certificates.find(c => 
        c.certificateNumber.toLowerCase().includes(certNumber.toLowerCase().trim())
      );
      setResult(found || 'not_found');
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-8 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight">Verifikasi Sertifikat</h3>
        </div>
        <p className="text-xs text-red-100 font-medium">Validasi keaslian sertifikat digital PGRI Lubuk Sikaping</p>
      </div>

      <div className="p-8 space-y-6">
        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor Sertifikat</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Cth: LBS/CERT/2024/..." 
                value={certNumber}
                onChange={e => setCertNumber(e.target.value)}
                className="w-full bg-slate-50 border-2 border-transparent focus:border-red-100 focus:bg-white px-6 py-4 rounded-2xl font-bold text-slate-800 outline-none transition-all pr-12"
              />
              <button 
                type="submit"
                disabled={isSearching}
                className="absolute right-2 top-2 bottom-2 w-10 bg-red-600 text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-all disabled:opacity-50"
              >
                {isSearching ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </form>

        {result && result !== 'not_found' && (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[24px] animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none mb-1">Terverifikasi</p>
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-tight leading-none">Sertifikat Asli</h4>
              </div>
            </div>
            <div className="space-y-3 pt-4 border-t border-emerald-100/50">
              <div className="flex justify-between">
                <span className="text-[9px] font-black text-emerald-600/60 uppercase tracking-widest">Nama Pemilik</span>
                <span className="text-[11px] font-bold text-slate-700">{result.memberName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[9px] font-black text-emerald-600/60 uppercase tracking-widest">Kegiatan</span>
                <span className="text-[11px] font-bold text-slate-700 text-right max-w-[150px]">{result.agendaTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[9px] font-black text-emerald-600/60 uppercase tracking-widest">Nomor</span>
                <span className="text-[11px] font-bold text-slate-700">{result.certificateNumber}</span>
              </div>
            </div>
            {onViewDetails && (
              <button 
                onClick={() => onViewDetails(result)}
                className="w-full mt-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-100 active:scale-95 transition-all"
              >
                Lihat Sertifikat
              </button>
            )}
          </div>
        )}

        {result === 'not_found' && (
          <div className="bg-red-50 border border-red-100 p-6 rounded-[24px] text-center animate-in zoom-in-95 duration-300">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-red-600 shadow-sm mx-auto mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h4 className="text-xs font-black text-red-600 uppercase tracking-widest mb-1">Data Tidak Ditemukan</h4>
            <p className="text-[10px] text-red-400 font-medium">Pastikan nomor sertifikat yang Anda masukkan sudah benar.</p>
          </div>
        )}
      </div>
    </div>
  );
};
