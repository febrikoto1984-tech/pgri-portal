
import React, { useEffect, useState } from 'react';
import { Member, Chairperson } from '../types';
import { getProfessionalBio } from '../services/geminiService';
import { DEFAULT_AVATAR } from '../constants';

interface MemberCardProps {
  member: Member;
  onEdit?: (member: Member) => void;
  chairperson: Chairperson;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, onEdit, chairperson }) => {
  const [bio, setBio] = useState<string>('');
  const [loadingBio, setLoadingBio] = useState(true);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchBio = async () => {
      setLoadingBio(true);
      const generatedBio = await getProfessionalBio(member.fullName, member.subject, member.level);
      if (isMounted) {
        setBio(generatedBio || 'Berdedikasi tinggi dalam mendidik generasi bangsa di Kabupaten Pasaman.');
        setLoadingBio(false);
      }
    };
    fetchBio();
    return () => { isMounted = false; };
  }, [member]);

  const formatDate = (dateStr: string) => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date(dateStr));
    } catch (e) {
      return dateStr;
    }
  };

  const handleShare = () => {
    setIsShareModalOpen(true);
  };

  const shareOptions = [
    { name: 'WhatsApp', icon: '📱', color: 'bg-emerald-500', action: () => {
      const text = encodeURIComponent(`Halo! Lihat Kartu Anggota Digital PGRI Lubuk Sikaping saya.\n\nNama: ${member.fullName}\nNIP: ${member.nip || '-'}\nUnit Kerja: ${member.schoolName}\n\nLihat di: ${window.location.origin}`);
      window.open(`https://wa.me/?text=${text}`, '_blank');
    }},
    { name: 'Telegram', icon: '✈️', color: 'bg-sky-500', action: () => window.open(`https://t.me/share/url?url=${window.location.href}&text=Kartu Digital PGRI: ${member.fullName}`, '_blank') },
    { name: 'Copy Link', icon: '🔗', color: 'bg-slate-700', action: () => {
      navigator.clipboard.writeText(window.location.href);
      alert('Tautan disalin ke papan klip!');
    }},
  ];

  return (
    <div className="flex flex-col items-center gap-6 print:gap-16 print:text-sharp w-full">
      {/* Container for Screen (Interactive Flip) with Auto-Scaling for Mobile */}
      <div className="no-print w-full flex justify-center items-center py-4">
        <div 
          className="relative w-[400px] h-[240px] perspective-1000 cursor-pointer group origin-center transition-transform duration-300" 
          onClick={() => setIsFlipped(!isFlipped)}
          style={{ 
            scale: 'clamp(0.4, (100vw - 40px) / 400, 1)' 
          }}
        >
          <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            
            {/* FRONT SIDE */}
            <div className="absolute inset-0 backface-hidden">
              <CardFront member={member} bio={bio} loadingBio={loadingBio} formatDate={formatDate} />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Lihat Bagian Belakang
              </div>
            </div>

            {/* BACK SIDE */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <CardBack member={member} chairperson={chairperson} />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                Lihat Bagian Depan
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Container for Print (Show Both Sides statically) */}
      <div className="hidden print:flex print:flex-col print:items-center print:gap-24">
        <div className="print:break-inside-avoid">
          <CardFront member={member} bio={bio} loadingBio={loadingBio} formatDate={formatDate} />
        </div>
        <div className="print:break-inside-avoid">
          <CardBack member={member} chairperson={chairperson} />
        </div>
      </div>

      {/* Action Bar (Edit/Share) - Screen Only */}
      <div className="no-print flex gap-3 justify-center">
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit && onEdit(member); }}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-slate-200 active:scale-95 transition-all border border-slate-200"
        >
          Edit Data
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); handleShare(); }}
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-full font-bold text-[11px] uppercase tracking-wider hover:bg-slate-200 active:scale-95 transition-all border border-slate-200"
        >
          Bagikan
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 no-print" onClick={(e) => e.stopPropagation()}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setIsShareModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-[320px] rounded-[40px] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="text-center mb-8">
              <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Bagikan Kartu</h4>
              <p className="text-xs text-slate-400 font-medium mt-1">Pilih platform untuk berbagi</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {shareOptions.map((opt) => (
                <button 
                  key={opt.name}
                  onClick={() => { opt.action(); setIsShareModalOpen(false); }}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-3xl hover:bg-slate-100 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${opt.color} rounded-2xl flex items-center justify-center text-xl shadow-lg`}>
                      {opt.icon}
                    </div>
                    <span className="font-black text-slate-700 text-sm uppercase tracking-wider">{opt.name}</span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- FRONT CARD COMPONENT --- */
const CardFront: React.FC<{ member: Member, bio: string, loadingBio: boolean, formatDate: (d: string) => string }> = ({ member, bio, loadingBio, formatDate }) => (
  <div className="relative w-[400px] h-[240px] bg-white rounded-[24px] shadow-2xl border-[2px] border-slate-100 overflow-hidden flex font-sans print:shadow-none print:print-card-border print:mx-auto hover-shine">
    <div className="absolute top-0 right-0 w-40 h-full bg-red-600 -skew-x-[20deg] translate-x-20 opacity-[0.03] pointer-events-none print:opacity-[0.08]"></div>
    
    {/* Left Accent Bar */}
    <div className="w-[125px] bg-red-600 flex flex-col items-center py-5 px-3 text-white relative z-10 print:bg-red-700">
      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4 print:shadow-none print:border print:border-red-800">
        <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo" className="w-10 h-10 object-contain" />
      </div>
      <div className="w-[90px] h-[110px] rounded-xl bg-white p-1 shadow-2xl border border-white/20 overflow-hidden print:shadow-none print:border-slate-300">
        <img src={member.photoUrl || DEFAULT_AVATAR} alt="" className="w-full h-full object-cover rounded-lg" />
      </div>
      <div className="mt-auto flex flex-col items-center gap-1">
        <span className="text-[7px] font-black tracking-[0.2em] opacity-80 uppercase text-center print:opacity-100 print:text-white">KARTU ANGGOTA</span>
      </div>
    </div>

    {/* Right side Info */}
    <div className="flex-1 p-6 flex flex-col bg-gradient-to-br from-white via-white to-slate-50/30 print:bg-white print:text-black">
      <div className="flex justify-between items-start mb-3">
        <div className="space-y-0.5">
          <h3 className="text-[13px] font-black text-slate-900 leading-tight uppercase line-clamp-2 max-w-[180px] print:text-black print:font-black">{member.fullName}</h3>
          <p className="text-[8px] font-black text-red-600 tracking-wider flex items-center gap-1 uppercase print:text-red-700">
            <span className="w-1 h-1 bg-red-600 rounded-full print:bg-red-700"></span> Lubuk Sikaping
          </p>
        </div>
        <div className="bg-emerald-500 text-white px-2 py-0.5 rounded-md text-[7px] font-black tracking-widest uppercase print:bg-emerald-600 print:text-white">AKTIF</div>
      </div>
      
      <div className="grid grid-cols-1 gap-y-1.5 py-1 flex-1">
        <InfoRow label="NIP" value={member.nip || '-'} />
        <InfoRow label="NUPTK" value={member.nuptk || '-'} />
        <InfoRow label="UNIT KERJA" value={member.schoolName} highlight />
        <InfoRow label="MAPEL" value={member.subject} />
        <InfoRow label="TGL DAFTAR" value={formatDate(member.registrationDate)} />
        <div className="mt-2 p-2 bg-slate-50/80 rounded-xl border border-slate-100 min-h-[42px] flex items-center print:bg-slate-50 print:border-slate-200">
          {loadingBio ? <div className="h-1.5 w-full bg-slate-200 rounded animate-pulse print:hidden"></div> : <p className="text-[7.5px] italic text-slate-600 leading-[1.3] print:text-black print:font-bold">"{bio}"</p>}
        </div>
      </div>
      
      <div className="flex justify-between items-end mt-2 pt-2 border-t border-slate-100/80 print:border-slate-300">
        <div className="flex flex-col gap-0.5">
          <p className="text-[6px] text-slate-500 font-black uppercase tracking-widest print:print-label-contrast">ID ANGGOTA</p>
          <p className="text-[8px] font-black text-slate-800 tracking-wider print:print-value-contrast">{member.id.toUpperCase()}</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <p className="text-[6px] text-slate-500 font-black uppercase tracking-widest print:print-label-contrast">PGRI KAB. PASAMAN</p>
          <div className="w-8 h-8 mt-1">
            <svg viewBox="0 0 100 100" className="w-full h-full text-black">
              <path d="M0,0 h30 v10 h-20 v20 h-10 z M70,0 h30 v30 h-10 v-20 h-20 z M0,70 h10 v20 h20 v10 h-30 z M70,100 h30 v-30 h-10 v-20 h-10 v10 h-10 v20 h-10 v20 z" fill="currentColor"/>
              <rect x="25" y="25" width="10" height="10" fill="currentColor" />
              <rect x="45" y="35" width="15" height="5" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* --- BACK CARD COMPONENT --- */
const CardBack: React.FC<{ member: Member, chairperson: Chairperson }> = ({ member, chairperson }) => (
  <div className="relative w-[400px] h-[240px] bg-white rounded-[24px] shadow-2xl border-[2px] border-slate-100 overflow-hidden flex flex-col font-sans print:shadow-none print:print-card-border print:mx-auto hover-shine">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
       <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo Watermark" className="w-40 h-40 grayscale opacity-10" />
    </div>

    <div className="bg-slate-900 px-5 py-3 text-white print:bg-black">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-center print:text-white">Persatuan Guru Republik Indonesia</h4>
      <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest text-center mt-0.5 print:text-slate-200">Kecamatan Lubuk Sikaping, Kabupaten Pasaman</p>
    </div>

    <div className="flex-1 p-4 relative z-10 flex flex-col print:text-black overflow-hidden justify-between">
      <div className="flex justify-between items-start mb-2">
        <div className="space-y-0.5">
          <h3 className="text-[13px] font-black text-slate-900 leading-tight uppercase print:text-black print:font-black">
            Ketentuan Anggota
          </h3>
          <p className="text-[8px] font-black text-red-600 tracking-wider flex items-center gap-1 uppercase print:text-red-700">
            <span className="w-1 h-1 bg-red-600 rounded-full print:bg-red-700"></span>
            PGRI Cabang Lubuk Sikaping
          </p>
        </div>
        <div className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md text-[7px] font-black tracking-widest uppercase border border-slate-200 print:text-black print:border-black">INFO</div>
      </div>

      <div className="flex-shrink-0">
        <ul className="space-y-1.5">
          <TermsItem text="Kartu ini adalah tanda pengenal resmi anggota PGRI Cabang Lubuk Sikaping." />
          <TermsItem text="Wajib dibawa pada saat kegiatan resmi organisasi atau pelayanan profesi." />
          <TermsItem text="Penyalahgunaan kartu dapat dikenakan sanksi sesuai AD/ART PGRI." />
          <TermsItem text="Jika kartu ini ditemukan, mohon hubungi Sekretariat Cabang terdekat." />
        </ul>
      </div>

      <div className="flex justify-between items-end mt-2">
        <div className="flex flex-col gap-1 items-center">
          <div className="w-12 h-12 bg-white p-1 border border-slate-200 rounded-lg flex items-center justify-center print:border-slate-400">
             <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800">
               <rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2" />
               <rect x="20" y="20" width="15" height="15" fill="currentColor" />
               <rect x="65" y="20" width="15" height="15" fill="currentColor" />
               <rect x="20" y="65" width="15" height="15" fill="currentColor" />
               <rect x="45" y="45" width="10" height="10" fill="currentColor" />
             </svg>
          </div>
          <span className="text-[5px] font-black text-slate-400 uppercase text-center tracking-widest print:text-black print:font-bold">VALIDASI QR</span>
        </div>

        <div className="text-center relative">
          <p className="text-[7px] font-bold text-slate-500 mb-6 print:text-slate-600 print:font-bold">Ketua Cabang,</p>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 opacity-30 pointer-events-none print:opacity-40">
             <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo Signature" className="w-10 h-10 grayscale brightness-50 contrast-125" />
          </div>
          <p className="text-[8px] font-black text-slate-900 border-b border-slate-300 pb-0.5 print:text-black print:font-black uppercase">{chairperson.name}</p>
          <p className="text-[6px] font-bold text-slate-400 mt-1 uppercase print:text-slate-700 print:font-bold">NIP. {chairperson.nip}</p>
        </div>
      </div>
    </div>

    <div className="h-1.5 w-full flex">
       <div className="flex-1 bg-red-600"></div>
       <div className="flex-1 bg-white"></div>
       <div className="flex-1 bg-slate-900"></div>
    </div>
  </div>
);

const TermsItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex gap-2 items-start">
    <div className="w-1 h-1 bg-red-500 rounded-full mt-1.5 shrink-0 print:bg-red-700"></div>
    <p className="text-[7px] text-slate-700 font-bold leading-tight print:text-black print:font-bold">{text}</p>
  </li>
);

const InfoRow: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="flex gap-2 items-start group/row">
    <p className="text-[6.5px] font-black text-slate-500 w-16 shrink-0 mt-0.5 uppercase tracking-widest print:print-label-contrast">{label}</p>
    <p className={`text-[8.5px] font-bold leading-none truncate ${highlight ? 'text-red-700 font-black print:text-red-800' : 'text-slate-700 print:print-value-contrast'}`}>
      {value}
    </p>
  </div>
);
