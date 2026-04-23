
import React from 'react';
import { Certificate, Chairperson } from '../types';

interface CertificateCardProps {
  certificate: Certificate;
  chairperson: Chairperson;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ certificate, chairperson }) => {
  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date(dateStr));
  };

  return (
    <div className="flex flex-col items-center gap-20 print:gap-10 w-full overflow-hidden">
      {/* PAGE 1: FRONT SIDE */}
      <div className="w-full flex justify-center items-center no-print">
        <div 
          className="relative w-[800px] h-[565px] bg-white rounded-xl shadow-2xl border-[12px] border-double border-red-600 p-12 flex flex-col items-center overflow-hidden origin-center"
          style={{ scale: 'clamp(0.3, (100vw - 40px) / 800, 1)' }}
        >
          {/* Background Watermarks */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center rotate-12">
             <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="" className="w-96 h-96 grayscale" />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 -skew-x-12 translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-600/5 -skew-x-12 -translate-x-10 translate-y-10"></div>

          {/* Header */}
          <div className="flex flex-col items-center text-center relative z-10 mb-8">
             <div className="w-20 h-20 mb-4 bg-white p-1 rounded-2xl shadow-xl"><img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" className="w-full h-full object-contain" alt="Logo" /></div>
             <h1 className="text-xl font-black uppercase tracking-[0.3em] text-slate-900 leading-tight">Persatuan Guru Republik Indonesia</h1>
             <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mt-1">Cabang Lubuk Sikaping, Kabupaten Pasaman</p>
             <div className="w-40 h-1 bg-red-600 mt-4 rounded-full"></div>
          </div>

          {/* Title */}
          <div className="text-center mb-10 relative z-10">
             <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase mb-2">Sertifikat</h2>
             <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">Nomor: {certificate.certificateNumber}</p>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col items-center text-center relative z-10 w-full px-10">
             <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-4">Diberikan Kepada:</p>
             <h3 className="text-3xl font-black text-slate-900 border-b-2 border-slate-200 pb-2 px-10 mb-6 uppercase tracking-tight">{certificate.memberName}</h3>
             <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-2xl">
                Telah berpartisipasi dan menyelesaikan pelatihan profesional <br/> 
                <span className="font-black text-red-600 uppercase tracking-wide text-lg">"{certificate.agendaTitle}"</span> <br/>
                dengan total bobot <span className="font-bold text-slate-900">{certificate.hours} Jam Pelajaran (JP)</span>.
             </p>
          </div>

          {/* Footer Signatures */}
          <div className="w-full flex justify-between items-end mt-12 px-10 relative z-10">
             <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center p-2">
                   <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900"><rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" /><rect x="25" y="25" width="20" height="20" fill="currentColor"/><rect x="55" y="55" width="20" height="20" fill="currentColor"/><rect x="55" y="25" width="20" height="20" fill="currentColor"/></svg>
                </div>
                <p className="text-[8px] font-black text-slate-400 uppercase mt-2 tracking-widest">Validasi Digital QR</p>
             </div>
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-500 mb-14 uppercase tracking-widest">Lubuk Sikaping, {formatDate(certificate.issueDate)} <br/>Ketua Cabang,</p>
                <div className="absolute top-20 right-10 opacity-10"><img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" className="w-16 h-16 grayscale" alt="" /></div>
                <p className="text-sm font-black text-slate-900 border-b-2 border-slate-900 pb-1 uppercase">{chairperson.name}</p>
                <p className="text-[9px] font-bold text-slate-500 mt-1 uppercase">NIP. {chairperson.nip}</p>
             </div>
          </div>

          {/* Corner Accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-8 border-l-8 border-red-600 rounded-tl-xl print:border-red-700"></div>
          <div className="absolute top-0 right-0 w-20 h-20 border-t-8 border-r-8 border-red-600 rounded-tr-xl print:border-red-700"></div>
          <div className="absolute bottom-0 left-0 w-20 h-20 border-b-8 border-l-8 border-red-600 rounded-bl-xl print:border-red-700"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-8 border-r-8 border-red-600 rounded-br-xl print:border-red-700"></div>
        </div>
      </div>

      <div className="print:block hidden w-full">
          <div className="relative w-full h-[565px] bg-white rounded-xl shadow-none border-[12px] border-double border-red-700 p-12 flex flex-col items-center overflow-hidden">
            {/* Same content but simplified for print or explicitly layouted */}
            {/* Using the original relative layout for print */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center rotate-12">
               <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="" className="w-96 h-96 grayscale" />
            </div>
            <div className="flex flex-col items-center text-center relative z-10 mb-8">
               <div className="w-20 h-20 mb-4 bg-white p-1 rounded-2xl shadow-xl"><img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" className="w-full h-full object-contain" alt="Logo" /></div>
               <h1 className="text-xl font-black uppercase tracking-[0.3em] text-slate-900 leading-tight">Persatuan Guru Republik Indonesia</h1>
               <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest mt-1">Cabang Lubuk Sikaping, Kabupaten Pasaman</p>
               <div className="w-40 h-1 bg-red-600 mt-4 rounded-full"></div>
            </div>
            <div className="text-center mb-10 relative z-10">
               <h2 className="text-5xl font-black text-slate-900 tracking-tighter uppercase mb-2">Sertifikat</h2>
               <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">Nomor: {certificate.certificateNumber}</p>
            </div>
            <div className="flex-1 flex flex-col items-center text-center relative z-10 w-full px-10">
               <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-4">Diberikan Kepada:</p>
               <h3 className="text-3xl font-black text-slate-900 border-b-2 border-slate-200 pb-2 px-10 mb-6 uppercase tracking-tight">{certificate.memberName}</h3>
               <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-2xl text-center">Telah berpartisipasi dan menyelesaikan pelatihan profesional <br/> <span className="font-black text-red-600 uppercase tracking-wide text-lg">"{certificate.agendaTitle}"</span> <br/> dengan total bobot <span className="font-bold text-slate-900">{certificate.hours} Jam Pelajaran (JP)</span>.</p>
            </div>
            <div className="w-full flex justify-between items-end mt-12 px-10 relative z-10">
               <div className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center p-2">
                     <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900"><rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" /><rect x="25" y="25" width="20" height="20" fill="currentColor"/><rect x="55" y="55" width="20" height="20" fill="currentColor"/><rect x="55" y="25" width="20" height="20" fill="currentColor"/></svg>
                  </div>
               </div>
               <div className="text-center">
                  <p className="text-[10px] font-bold text-slate-500 mb-14 uppercase tracking-widest">Lubuk Sikaping, {formatDate(certificate.issueDate)} <br/>Ketua Cabang,</p>
                  <p className="text-sm font-black text-slate-900 border-b-2 border-slate-900 pb-1 uppercase">{chairperson.name}</p>
                  <p className="text-[9px] font-bold text-slate-500 mt-1 uppercase">NIP. {chairperson.nip}</p>
               </div>
            </div>
          </div>
      </div>

      {/* PAGE 2: BACK SIDE (Syllabus) */}
      <div className="w-full flex justify-center items-center no-print mt-[-100px] mb-[-100px]">
        <div 
          className="relative w-[800px] h-[565px] bg-white rounded-xl shadow-2xl border-[12px] border-double border-slate-200 p-16 flex flex-col origin-center"
          style={{ scale: 'clamp(0.3, (100vw - 40px) / 800, 1)' }}
        >
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-[0.2em] text-center mb-10 border-b-4 border-slate-900 pb-4">Struktur Program Pelatihan</h3>
          <div className="flex-1 overflow-hidden">
              <table className="w-full border-collapse">
                 <thead>
                    <tr className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest text-left">
                       <th className="p-4 rounded-tl-xl">Materi / Kompetensi</th>
                       <th className="p-4 rounded-tr-xl text-center">Alokasi Waktu (JP)</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {(certificate.syllabus || []).map((item, idx) => (
                      <tr key={idx} className="text-slate-700 text-xs font-bold">
                         <td className="p-4">{idx + 1}. {item.topic}</td>
                         <td className="p-4 text-center">{item.hours}</td>
                      </tr>
                    ))}
                 </tbody>
                 <tfoot>
                    <tr className="bg-slate-50 font-black text-slate-900 text-xs uppercase tracking-tight">
                       <td className="p-4">Total Jam Pelajaran</td>
                       <td className="p-4 text-center">{certificate.hours} JP</td>
                    </tr>
                 </tfoot>
              </table>
          </div>
          <div className="mt-10 flex flex-col items-center">
              <div className="bg-emerald-50 text-emerald-600 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] border border-emerald-100 mb-8">Predikat: {certificate.grade}</div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">Dokumen ini diterbitkan secara elektronik oleh Sistem Informasi <br/> PGRI Digital Cabang Lubuk Sikaping</p>
          </div>
        </div>
      </div>
      
      <style>{`
        @media print {
          body { visibility: hidden; }
          .print-center { visibility: visible; }
          #root > div > main > div { visibility: visible; position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
};
