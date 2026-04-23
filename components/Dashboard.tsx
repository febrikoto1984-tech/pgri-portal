
import React, { useState, useMemo } from 'react';
import { Member, SchoolLevel, ViewState, NewsItem, AgendaItem, UserRole, DocumentItem, Certificate } from '../types';
import { getProfessionalBio } from '../services/geminiService';
import { CertificateVerifier } from './CertificateVerifier';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardProps {
  members: Member[];
  news: NewsItem[];
  agenda: AgendaItem[];
  documents: DocumentItem[];
  certificates: Certificate[];
  onRegisterClick: () => void;
  setView: (view: ViewState) => void;
  onVerifyCert: (cert: Certificate) => void;
  userRole: UserRole;
  loggedInUsername?: string | null;
  onJoinAgenda?: (agendaId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  members, 
  news, 
  agenda, 
  documents, 
  certificates,
  onRegisterClick, 
  setView, 
  onVerifyCert,
  userRole,
  loggedInUsername,
  onJoinAgenda 
}) => {
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [activeNewsCategory, setActiveNewsCategory] = useState<string>('Semua');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return 'Selamat Pagi';
    if (hour >= 11 && hour < 15) return 'Selamat Siang';
    if (hour >= 15 && hour < 19) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const getGreetingIcon = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return (
      <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    );
    if (hour >= 11 && hour < 17) return (
       <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
       </svg>
    );
    return (
      <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    );
  };

  const displayName = useMemo(() => {
    const member = members.find(m => 
      m.nip === loggedInUsername || m.nuptk === loggedInUsername || m.fullName === loggedInUsername || m.id === loggedInUsername
    );
    if (member) return member.fullName;
    if (userRole === 'admin') return 'Administrator';
    if (userRole === 'treasurer') return 'Bendahara';
    return loggedInUsername || 'Rekan Guru';
  }, [members, loggedInUsername, userRole]);

  const stats = {
    total: members.length,
    slb: members.filter(m => m.level === SchoolLevel.SLB).length,
    tk: members.filter(m => m.level === SchoolLevel.TK).length,
    sd: members.filter(m => m.level === SchoolLevel.SD).length,
    sltp: members.filter(m => m.level === SchoolLevel.SLTP).length,
    slta: members.filter(m => m.level === SchoolLevel.SLTA).length,
  };

  const handleAskAI = async () => {
    setLoadingAi(true);
    const tip = await getProfessionalBio('Bapak/Ibu Guru', 'Pengembangan Profesi', 'Umum');
    setAiTip(tip);
    setLoadingAi(false);
  };

  const handleDownload = (doc: DocumentItem) => {
    setDownloadToast(`Mengunduh ${doc.title}... 📥`);
    if (doc.url && doc.url !== '#') {
      window.open(doc.url, '_blank');
    }
    setTimeout(() => {
      setDownloadToast(null);
    }, 3000);
  };

  const newsCategories = ['Semua', ...Array.from(new Set(news.map(item => item.category)))];

  const filteredNews = activeNewsCategory === 'Semua' 
    ? news 
    : news.filter(item => item.category === activeNewsCategory);

  const mainMenus = [
    ...(userRole === 'admin' ? [
        { id: 'approvals', label: 'Verifikasi', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', color: 'bg-emerald-50 text-emerald-600' }
    ] : []),
    ...(userRole === 'admin' || userRole === 'treasurer' ? [
        { id: 'list', label: 'Data Anggota', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'bg-blue-50 text-blue-600' },
        { id: 'reports', label: 'Laporan', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'bg-indigo-50 text-indigo-600' }
    ] : []),
    { id: 'certificates', label: 'Sertifikat', icon: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z', color: 'bg-red-50 text-red-600' },
    { id: 'card', label: 'Cetak Kartu', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', color: 'bg-purple-50 text-purple-600' },
    ...(userRole === 'admin' || userRole === 'treasurer' ? [
        { id: 'management', label: 'Manajemen', icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4', color: 'bg-slate-900 text-white' }
    ] : []),
    { id: 'settings', label: 'Pengaturan', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z', color: 'bg-slate-50 text-slate-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      {/* Personalized Greeting with Minimalist Header */}
      <section className="px-1 flex justify-between items-center">
        <div>
           <div className="flex items-center gap-2 mb-1">
              {getGreetingIcon()}
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{getGreeting()}</span>
           </div>
           <h2 className="text-3xl font-black text-[#1a2b4b] leading-tight">
             <span className="text-red-600 block text-sm font-black uppercase tracking-widest mb-1 opacity-80">Selamat Datang,</span>
             {displayName}
           </h2>
           <p className="text-slate-400 mt-2 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
             Portal Digital PGRI <span className="w-1 h-1 bg-red-600 rounded-full"></span> <span>Lubuk Sikaping</span>
           </p>
        </div>
        <div className="w-14 h-14 rounded-[22px] bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center border border-slate-100 group transition-transform hover:scale-110">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400 group-hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
           </svg>
        </div>
      </section>

      {/* Main Service Menu - Quick Access */}
      <section className="space-y-4">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Menu Layanan</h3>
        <div className="grid grid-cols-3 gap-3">
          {mainMenus.map((menu, idx) => (
            <button 
              key={idx}
              onClick={() => setView(menu.id as ViewState)}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-[24px] border border-slate-50 shadow-sm active:scale-90 transition-all group"
            >
              <div className={`w-12 h-12 ${menu.color} rounded-2xl flex items-center justify-center transition-transform group-hover:-translate-y-1`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menu.icon} />
                </svg>
              </div>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-tight text-center leading-tight">
                {menu.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Agenda & Unduhan - Dynamic */}
      <div className="grid grid-cols-1 gap-6">
        {/* Agenda Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Agenda Kegiatan</h3>
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest cursor-pointer hover:underline">Lihat Kalender</span>
          </div>
          <div className="space-y-3">
            {agenda.length > 0 ? agenda.map((item, idx) => (
              <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-50 shadow-sm flex items-center gap-4 group hover:border-red-100 transition-colors">
                <div className="w-12 h-14 bg-red-50 rounded-2xl flex flex-col items-center justify-center shrink-0">
                  <p className="text-red-600 font-black text-lg leading-none">{item.day}</p>
                  <p className="text-red-400 font-black text-[8px] mt-1">{item.month}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 leading-tight">{item.event}</h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-1 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item.time}
                  </p>
                </div>
              </div>
            )) : (
              <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-100 text-center">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Belum ada agenda terdekat</p>
              </div>
            )}
          </div>
        </section>

        {/* Download Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Unduhan Dokumen Member</h3>
          </div>
          <div className="bg-slate-900 rounded-[32px] p-2 space-y-1">
            {documents.filter(d => d.visibility === 'member').length > 0 ? documents.filter(d => d.visibility === 'member').slice(0, 3).map((doc) => (
              <div 
                key={doc.id} 
                onClick={() => handleDownload(doc)}
                className="bg-slate-800/50 p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white leading-tight">{doc.title}</p>
                    <p className="text-[9px] text-slate-500 font-medium uppercase tracking-widest">{doc.category} • {doc.size}</p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 opacity-40 font-black uppercase text-[10px] tracking-widest text-white">Belum ada dokumen member</div>
            )}
          </div>
        </section>
      </div>

      {/* Reminder Card */}
      <div className="bg-[#fff7d1] rounded-3xl p-6 border border-yellow-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
        <h3 className="text-[#854d0e] text-xl font-extrabold mb-1">Daftarkan Anggota!</h3>
        <p className="text-[#a16207] text-xs font-medium mb-6">Pastikan data anggota diperbarui untuk pendataan tahun 2024.</p>
        
        <button 
          onClick={onRegisterClick}
          className="bg-[#fbbf24] text-white px-8 py-3 rounded-2xl font-black text-sm shadow-lg shadow-yellow-200 active:scale-95 transition-transform"
        >
          Daftar Sekarang
        </button>

        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
           </svg>
        </div>
      </div>

      {/* Certificate Verification Section */}
      <CertificateVerifier 
        certificates={certificates} 
        onViewDetails={onVerifyCert}
      />

      {/* News Section with Filtering - Dynamic */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Berita Terkini</h3>
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest cursor-pointer hover:underline">Semua Berita</span>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 px-1">
          {newsCategories.map(category => (
            <button
              key={category}
              onClick={() => setActiveNewsCategory(category)}
              className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                activeNewsCategory === category 
                  ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-100' 
                  : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x -mx-5 px-5 no-scrollbar min-h-[300px]">
          {filteredNews.length > 0 ? filteredNews.map((newsItem) => (
            <div key={newsItem.id} className="min-w-[280px] bg-white rounded-[32px] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-50 snap-center transition-all animate-in fade-in zoom-in-95 duration-300">
              <div className="h-40 relative bg-slate-100 flex items-center justify-center text-slate-300">
                {newsItem.image ? (
                  <img src={newsItem.image} alt={newsItem.title} className="w-full h-full object-cover" />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                )}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-black text-red-600 uppercase tracking-wider">
                  {newsItem.category}
                </div>
              </div>
              <div className="p-5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{newsItem.date}</span>
                <h4 className="text-sm font-black text-slate-900 mt-1 leading-tight line-clamp-2">
                  {newsItem.title}
                </h4>
                <button className="mt-4 text-[10px] font-black text-indigo-600 flex items-center gap-1 group">
                  BACA SELENGKAPNYA
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          )) : (
            <div className="w-full flex flex-col items-center justify-center py-10 opacity-40">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Tidak ada berita kategori ini</p>
            </div>
          )}
        </div>
      </section>

      {/* Karir Help Section */}
      <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
            </div>
            <h4 className="font-bold text-emerald-900 text-sm">Saran Profesional</h4>
          </div>
          <button 
            onClick={handleAskAI}
            disabled={loadingAi}
            className="text-[10px] font-black uppercase text-emerald-600 tracking-wider hover:underline"
          >
            {loadingAi ? 'Menganalisis...' : 'Minta Saran'}
          </button>
        </div>
        {aiTip ? (
          <p className="text-xs text-emerald-800 leading-relaxed italic animate-in fade-in duration-500">
            "{aiTip}"
          </p>
        ) : (
          <p className="text-xs text-emerald-600/60 leading-relaxed">
            Klik tombol di atas untuk mendapatkan tips pengembangan karir guru secara otomatis.
          </p>
        )}
      </div>

      {/* Stats Summary Grid & Chart */}
      <div className="space-y-4">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">Statistik Anggota</h3>
        <div className="bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm space-y-6">
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'SLB', value: stats.slb, color: '#a855f7' },
                    { name: 'TK', value: stats.tk, color: '#22c55e' },
                    { name: 'SD', value: stats.sd, color: '#ef4444' },
                    { name: 'SLTP', value: stats.sltp, color: '#f97316' },
                    { name: 'SLTA', value: stats.slta, color: '#3b82f6' },
                  ]}
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={8}
                  dataKey="value"
                >
                  <Cell fill="#a855f7" />
                  <Cell fill="#22c55e" />
                  <Cell fill="#ef4444" />
                  <Cell fill="#f97316" />
                  <Cell fill="#3b82f6" />
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontBlack: '800' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <StatItem label="SLB" value={stats.slb} color="text-purple-500" />
            <StatItem label="TK" value={stats.tk} color="text-green-500" />
            <StatItem label="SD" value={stats.sd} color="text-red-500" />
            <StatItem label="SLTP" value={stats.sltp} color="text-orange-500" />
            <StatItem label="SLTA" value={stats.slta} color="text-blue-500" />
          </div>
        </div>
      </div>

      {/* Download Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 z-[100]">
          {downloadToast}
        </div>
      )}
    </div>
  );
};

const StatItem: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
  <div className="bg-white p-4 rounded-3xl border border-slate-50 shadow-sm text-center">
    <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">{label}</p>
    <p className={`text-xl font-black ${color}`}>{value}</p>
  </div>
);
