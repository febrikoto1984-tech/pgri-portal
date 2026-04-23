
import React, { useState } from 'react';
import { SocialMediaSettings, NewsItem, Chairperson, Certificate, DocumentItem } from '../types';
import { DEFAULT_BOARD_MEMBERS } from '../App';
import { CertificateVerifier } from './CertificateVerifier';

const DIVISION_HEADS = [
  {
    division: 'Kaderisasi dan Organisasi',
    head: 'Yulefrikal, S.Pd',
    members: ['Amri R S.Ag, M.Pd', 'Risti Yanti,S.Pd', 'Mairita, S.Pd', 'Elia Titi Darlusi, S.Pd']
  },
  {
    division: 'Pengembangan Profesi dan Karier Guru, Pendidik dan Tenaga Kependidikan',
    head: 'Yoni Mestika, M.Pd',
    members: ['Indrawardi, S.Pd', 'HusnulFfitri, S.Pd', 'Yayuni Putri, S.Pd', 'Reni Deltagia, S.Pd']
  },
  {
    division: 'Penegakan Kode Etik dan Advokasi',
    head: 'Elfajridel, S.Pd',
    members: ['Dahnuri Siregar, S.Pd', 'Adtri Naldo, S.Pd', 'Mirna Adetyana, S.Pd', 'Ermis Nasution, S.Pd']
  },
  {
    division: 'Bantuan Hukum dan Perlindungan Profesi',
    head: 'Maya Putri Handayani, S.Pd',
    members: ['Vivin Sulistya, S.Pd', 'RestiI Hidayati PutriI, S.Pd', 'Drs. Arham Thaher, M.A', 'Anti Yunita, S.Pd']
  },
  {
    division: 'Penelitian dan Pengabdian Masyarakat',
    head: 'Yusparina, S.Pd',
    members: ['Mutia Khaira. S.Ag M.Pd', 'Rita Irawati, S.Pd', 'Rahmi laila fitri, S.Pd', 'Ewiza Asma Putri, S.Pd']
  },
  {
    division: 'Pembinaan dan Pengembangan Lembaga Pendidikan',
    head: 'Eli Putriana, S.Pd',
    members: ['Rosnelly, S.Pd', 'Fitri Yusuf, S.Pd', 'Era Trusna Wati, S.Pd', 'Defitria Daherman, S.Pd']
  },
  {
    division: 'Kerjasama dan Pengembangan Usaha',
    head: 'Monliadi Guci, S.Pd',
    members: ['Herman priatri, s.pd', 'Made Putra, S.Pd', 'Zulkarnain, S.Pd', 'Adilmanfitri, S.Pd']
  },
  {
    division: 'Kesejahteraan dan Ketenagakerjaan',
    head: 'Ria Wahyuni, S.Pd',
    members: ['Hami Marini, M.Pd', 'Jaka Saputra, S.Pd', 'Juli Amaini, S.Pd', 'Afrizal, S.Pd']
  },
  {
    division: 'Pemberdayaan Perempuan',
    head: 'Yelma Gusneli, M.Pd',
    members: ['Ita Herawati, S.Pd', 'Efita Misda, S.Pd', 'Silvida yenti, S.Pd', 'Elisa Nabila, S.Pd']
  },
  {
    division: 'Komunikasi dan Informasi',
    head: 'Trisna Syofneli Putri, S.Pd',
    members: ['Abubakar Siddik', 'Eko Fitra, S.Pd', 'Afrida, S.Pd', 'Trisnaldi Mulia, S.Pd']
  },
  {
    division: 'Keanggotaan dan Digitalisasi Organisasi',
    head: 'Harsanti Tyas, S.Pd',
    members: ['Asmindra Bakma,S.S', 'Eki Irawansyah Putra, S.Pd', 'Dolli Febrian, S.Pd']
  },
  {
    division: 'Olahraga, Seni dan Budaya',
    head: 'Rizki Kurniawan, S.Pd',
    members: ['Jeni Arfi, M.Pd', 'Muklis, M.Pd', 'Prima Nanda, S.Pd', 'Herry Yulisman, S.Pd', 'Syaiful Mirwan, A.Md']
  },
  {
    division: 'Pembinaan Mental dan Karakter Bangsa',
    head: 'Yandri, S.Pd',
    members: ['Ramadani, S.Pd', 'Zunaldi, S.Ag, M.Pd', 'Aidil, S.Pd', 'Leni mariati, S.Pd']
  },
  {
    division: 'Hubungan Antar Lembaga',
    head: 'Yuliza, M.Pd',
    members: ['Nur Asmira, S.Pd', 'Trinaldi, S.E', 'Wiyarnis, S.Pd', 'Andri Autama, S.Pd']
  },
  {
    division: 'Pembinaan dan Pengambangan PAUDNI, Pendidikan Khusus dan Non Formal',
    head: 'Suvianis, S.Pd',
    members: ['Febrian Saputra, S.Pd', 'Eka delia, S.Pd', 'Maili harianti Khaira, S.Pd', 'Irma Silvia, S.Pd']
  }
];

import { DEFAULT_AVATAR } from '../constants';

interface LandingPageProps {
  onGetStarted: () => void;
  socialMedia: SocialMediaSettings;
  news: NewsItem[];
  certificates: Certificate[];
  documents: DocumentItem[];
  chairperson: Chairperson;
  onCheckCert?: () => void;
  onVerifyCert?: (cert: Certificate) => void;
  onViewAllNews?: () => void;
  onViewNewsDetail?: (newsItem: NewsItem) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ 
  onGetStarted, 
  socialMedia, 
  news, 
  certificates,
  documents,
  chairperson, 
  onCheckCert, 
  onVerifyCert,
  onViewAllNews, 
  onViewNewsDetail 
}) => {
  const [expandedDivision, setExpandedDivision] = useState<number | null>(null);

  const quickLinks = [
    { label: 'Pendaftaran', sub: 'Anggota Baru', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z', color: 'bg-red-50 text-red-600', action: onGetStarted },
    { label: 'Sertifikat', sub: 'Cek E-Sertifikat', icon: 'M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z', color: 'bg-indigo-50 text-indigo-600', action: () => document.getElementById('cert-verifier')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'E-Laporan', sub: 'Keuangan Publik', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H5a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2v14a2 2 0 01-2 2z', color: 'bg-emerald-50 text-emerald-600', action: onGetStarted },
    { label: 'Informasi', sub: 'Warta PGRI LBS', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z', color: 'bg-amber-50 text-amber-600', action: () => document.getElementById('news-section')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  return (
    <div className="flex flex-col animate-page-entry bg-[#fcfdfe]">
      {/* Hero Section */}
      <section className="relative h-[65vh] hero-gradient overflow-hidden flex flex-col justify-end p-10 text-white">
        <div className="absolute top-0 left-0 w-full h-full">
           <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" alt="" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
           <div className="absolute inset-0 bg-gradient-to-t from-[#991b1b] via-transparent to-black/30"></div>
        </div>
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-2 shadow-2xl">
               <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo" className="w-full h-full object-contain" />
            </div>
            <div><p className="text-[9px] font-black uppercase tracking-[0.4em] text-red-200">Kecamatan Lubuk Sikaping</p><h2 className="text-lg font-black leading-none uppercase tracking-tight">PGRI Digital Portal</h2></div>
          </div>
          <h1 className="text-5xl font-black leading-[1.0] tracking-tighter">Transformasi <br/><span className="text-red-200">Digital Guru</span> <br/>Pasaman.</h1>
          <p className="text-red-50 text-sm font-medium leading-relaxed opacity-90">Sistem informasi manajemen terpadu untuk pendataan, iuran, dan layanan profesi pendidik.</p>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="px-6 -mt-10 relative z-20 mb-12">
        <div className="bg-white/95 backdrop-blur-xl p-6 rounded-[40px] shadow-2xl shadow-slate-200 border border-white/50 grid grid-cols-2 gap-4">
          {quickLinks.map((link, i) => (
            <button key={i} onClick={link.action} className="flex flex-col items-center text-center p-4 rounded-3xl transition-all hover:bg-slate-50 active:scale-95 group">
              <div className={`w-14 h-14 ${link.color} rounded-2xl flex items-center justify-center mb-3 shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all`}><svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={link.icon} /></svg></div>
              <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{link.label}</h4>
              <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">{link.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Sambutan Section */}
      <section className="px-6 py-20 bg-white border-y border-slate-100 mt-10">
        <div className="flex flex-col items-center text-center space-y-6 mb-16">
          <div className="w-28 h-28 rounded-full border-4 border-red-50 overflow-hidden shadow-2xl p-1 bg-white">
            <img src={chairperson.photoUrl || DEFAULT_AVATAR} alt="Ketua PGRI" className="w-full h-full object-cover rounded-full" />
          </div>
          <div className="space-y-1"><h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{chairperson.name}</h3><p className="text-red-600 text-xs font-black uppercase tracking-widest">Ketua PGRI Lubuk Sikaping</p><p className="text-slate-400 text-[10px] font-bold">NIP. {chairperson.nip}</p></div>
          <p className="text-sm text-slate-500 font-medium leading-relaxed italic max-w-sm px-4">"Transformasi digital bukan hanya tentang teknologi, tapi tentang bagaimana kita memperkuat solidaritas untuk masa depan guru yang lebih baik."</p>
        </div>

        <div className="pt-10 border-t border-slate-100 border-dashed">
          <h2 className="text-xl font-black text-slate-900 tracking-tight text-center mb-8">Susunan Pengurus Harian</h2>
          <div className="grid grid-cols-1 gap-3">
             {DEFAULT_BOARD_MEMBERS.map((member, i) => (
                <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-slate-300 shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">{member.position}</p>
                    <p className="text-sm font-bold text-slate-800">{member.name}</p>
                  </div>
                </div>
             ))}
          </div>
        </div>

        <div className="pt-10 mt-10 border-t border-slate-100 border-dashed">
          <h2 className="text-xl font-black text-slate-900 tracking-tight text-center mb-8">Ketua Bidang & Anggota</h2>
          <div className="space-y-3">
             {DIVISION_HEADS.map((divisionItem, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300">
                   <button 
                      onClick={() => setExpandedDivision(expandedDivision === i ? null : i)}
                      className="w-full text-left p-4 flex items-start gap-4 transition-colors hover:bg-slate-50"
                   >
                      <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center font-black text-red-600 shrink-0">
                         {i + 1}
                      </div>
                      <div className="flex-1 flex items-center h-10">
                         <p className="text-sm font-bold text-slate-800">{divisionItem.division}</p>
                      </div>
                      <div className="pt-2">
                         <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${expandedDivision === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                   </button>
                   <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedDivision === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                   >
                      <div className="px-4 pb-4 pt-1 ml-[56px]">
                         <div className="mb-4">
                            <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Ketua Bidang</p>
                            <p className="text-sm font-bold text-slate-800">{divisionItem.head}</p>
                         </div>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 border-b border-slate-100 pb-2">Anggota Bidang</p>
                         <ul className="space-y-1.5">
                            {divisionItem.members.map((member, idx) => (
                               <li key={idx} className="text-xs font-bold text-slate-600 flex items-center gap-2">
                                  <span className="w-4 h-4 bg-slate-100 text-[8px] rounded-full flex items-center justify-center text-slate-400 shrink-0">{idx + 1}</span>
                                  {member}
                               </li>
                            ))}
                         </ul>
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Certificate Verification */}
      <section id="cert-verifier" className="px-6 mb-12 scroll-mt-24">
        <CertificateVerifier 
          certificates={certificates} 
          onViewDetails={onVerifyCert}
        />
      </section>

      {/* Featured Video */}
      <section className="px-6 py-8 space-y-6">
        <div className="flex items-center justify-between">
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Galeri Kegiatan</h2>
           <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg></div>
        </div>
        <div className="relative aspect-video rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
          <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${socialMedia.youtubeVideoId}?modestbranding=1&rel=0`} title="PGRI Video" frameBorder="0" allowFullScreen></iframe>
        </div>
      </section>

      {/* Berita Section */}
      <section id="news-section" className="px-6 py-12 space-y-8 bg-slate-50/50">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Warta Pendidikan</h2>
          <span onClick={onViewAllNews} className="text-[10px] font-black text-red-600 uppercase tracking-widest cursor-pointer hover:underline">Lihat Semua</span>
        </div>
        <div className="grid grid-cols-1 gap-8">
          {news.length > 0 ? news.slice(0, 2).map((item) => (
            <div key={item.id} onClick={() => onViewNewsDetail?.(item)} className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
              <div className="h-52 relative overflow-hidden bg-slate-100 flex items-center justify-center text-slate-300">
                {item.image ? (
                  <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                )}
                <div className="absolute top-5 left-5 bg-red-600 text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">{item.category}</div>
              </div>
              <div className="p-8"><div className="flex items-center gap-2 mb-3"><span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</span></div><h3 className="text-xl font-bold text-slate-800 leading-tight mb-4 group-hover:text-red-600 transition-all">{item.title}</h3></div>
            </div>
          )) : (
            <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400">Belum ada warta terbaru</div>
          )}
        </div>
      </section>

      {/* Unduhan Publik Section */}
      <section className="px-6 py-12 space-y-8">
        <div className="flex flex-col space-y-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Unduhan Publik</h2>
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Dokumen & Administrasi Umum</p>
        </div>
        <div className="space-y-3">
          {documents.filter(d => d.visibility === 'public').length > 0 ? documents.filter(d => d.visibility === 'public').map((doc) => (
            <div key={doc.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-red-100 hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <div>
                   <h4 className="text-sm font-black text-slate-800 leading-tight mb-1 group-hover:text-red-700 transition-colors uppercase tracking-tight">{doc.title}</h4>
                   <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{doc.category} • {doc.size}</p>
                </div>
              </div>
              <a 
                href={doc.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg hover:bg-red-600 transition-all active:scale-90"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              </a>
            </div>
          )) : (
            <div className="text-center py-10 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Tidak ada dokumen publik</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative pt-20 pb-12 bg-slate-900 text-white overflow-hidden text-center">
         <div className="px-8 flex flex-col items-center space-y-12 relative z-10">
            <div className="space-y-4"><h3 className="text-3xl font-black tracking-tight">Siap Memulai?</h3><p className="text-slate-400 text-sm max-w-xs mx-auto">Masuk ke portal digital Anda untuk akses layanan anggota lengkap.</p></div>
            <button onClick={onGetStarted} className="w-full max-w-sm bg-red-600 text-white py-6 rounded-[32px] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-red-500 transition-all active:scale-95 border-b-4 border-red-800">LOGIN PORTAL</button>
            <div className="flex items-center gap-4">
               <a href={socialMedia.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all group">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
               </a>
            </div>
            <div className="flex flex-col items-center gap-6"><div className="flex items-center gap-4"><img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="" className="w-12 h-12 grayscale invert" /><div><p className="text-sm font-black uppercase tracking-widest">PGRI PASAMAN</p><p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">Lubuk Sikaping</p></div></div><p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.4em]">&copy; 2025 Digital Portal PGRI LBS</p></div>
         </div>
      </footer>
    </div>
  );
};
