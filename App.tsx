
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { RegistrationForm } from './components/RegistrationForm';
import { MemberList } from './components/MemberList';
import { MemberCard } from './components/MemberCard';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { MobileDrawer } from './components/MobileDrawer';
import { Management } from './components/Management';
import { CertificateCard } from './components/CertificateCard';
import { ChatAssistant } from './components/ChatAssistant';
import { NotificationTray } from './components/NotificationTray';
import { apiService } from './services/apiService';
import { Member, ViewState, UserRole, MemberStatus, Chairperson, Transaction, SocialMediaSettings, NewsItem, AgendaItem, Certificate, DocumentItem, AppNotification } from './types';

const STORAGE_KEY = 'pgri_lubuk_sikaping_members';
const CHAIRPERSON_KEY = 'pgri_lubuk_sikaping_chairperson';
const FINANCE_KEY = 'pgri_lubuk_sikaping_finance';
const SOCIAL_MEDIA_KEY = 'pgri_lubuk_sikaping_social';
const NEWS_KEY = 'pgri_lubuk_sikaping_news';
const AGENDA_KEY = 'pgri_lubuk_sikaping_agenda';
const CERT_KEY = 'pgri_lubuk_sikaping_certs';
const DOCS_KEY = 'pgri_lubuk_sikaping_docs';
const NOTIF_KEY = 'pgri_lubuk_sikaping_notifications';

const DEFAULT_CHAIRPERSON: Chairperson = {
  name: 'Mardanis Darasan, S.Pd',
  nip: '-'
};

export const DEFAULT_BOARD_MEMBERS = [
  { position: 'Ketua', name: 'Mardanis Darasan, S.Pd' },
  { position: 'Wakil Ketua I', name: 'Febri, S.Pd, M.Pd.T' },
  { position: 'Wakil Ketua II', name: 'Zulkifli, S.Pd' },
  { position: 'Wakil Ketua III', name: 'Elfi Yanti, S.Pd' },
  { position: 'Sekretaris', name: 'Osmizal Hendra, S.Pd' },
  { position: 'Wakil Sekretaris', name: 'Aris Kurniawan, S.Pd' },
  { position: 'Bendahara', name: 'Helma Dyona, M.Pd' },
  { position: 'Wakil Bendahara', name: 'Ritha Thamsil, S.Pd' }
];

const DEFAULT_NEWS: NewsItem[] = [
  {
    id: "news1",
    title: "PGRI Pasaman Gelar Seminar Pendidikan di Era Digital",
    date: "2026-04-18",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600",
    category: "Pendidikan",
    content: "Dalam upaya meningkatkan kompetensi guru, PGRI Kab. Pasaman mengadakan seminar nasional bertema 'Tantangan dan Peluang Pendidik di Era Society 5.0'. Acara ini dihadiri oleh ratusan guru dari berbagai wilayah Kabupaten Pasaman untuk memperdalam pemahaman literasi digital dalam metode pengajaran inovatif."
  },
  {
    id: "news2",
    title: "PGRI Dorong Percepatan Pengangkatan Guru Honorer Menjadi PPPK",
    date: "2026-03-25",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600",
    category: "Kebijakan",
    content: "Ketua PGRI menegaskan kembali komitmen organisasi untuk terus mengawal kebijakan pemerintah daerah terkait penyelesaian status guru honorer agar segera tertampung sebagai ASN PPPK guna menjamin kesejahteraan dan jaminan hari tua para pendidik di Lubuk Sikaping."
  },
  {
    id: "news3",
    title: "Peluncuran Portal Digital Terpadu PGRI Lubuk Sikaping",
    date: "2026-04-01",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
    category: "Inovasi",
    content: "Langkah besar bagi dunia pendidikan Pasaman, PGRI Cabang Lubuk Sikaping sukses meluncurkan aplikasi portal digital. Kini pendaftaran anggota baru, validasi identitas NUPTK, hingga pencatatan iuran wajib dapat dilakukan dengan sangat transparan dan mudah dimonitor secara online."
  },
  {
    id: "news4",
    title: "Pelatihan Implementasi Kurikulum Nasional bagi Guru SD dan SMP",
    date: "2026-02-15",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
    category: "Pelatihan",
    content: "Bekerja sama dengan komunitas belajar, PGRI memfasilitasi bimbingan teknis perancangan alat ajar yang atraktif untuk perwakilan guru dari setiap sekolah. Pelatihan ini merupakan langkah agar guru dapat leluasa menerapkan diferensiasi instruksional pada pesertai didiknya di masa peralihan transisi kurikulum."
  },
  {
    id: "news5",
    title: "Peringatan Hari Guru: PGRI Bangun Monumen Edukasi",
    date: "2025-11-26",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600",
    category: "Kegiatan",
    content: "Momen membanggakan terjadi dalam peringatan Hari Guru tempo hari. Secara kolektif dan mandiri, donasi para pahlawan tanpa tanda jasa ini berhasil merealisasi pembangunan prasasti penghargaan atas jasa para tenaga pendidik terdahulu di pelataran alun-alun kota Kabupaten."
  }
];

const DEFAULT_DOCS: DocumentItem[] = [
  { id: 'doc1', title: 'Formulir Pendataan 2024', size: '1.2 MB', url: '#', category: 'Administrasi', uploadDate: '2024-01-10', visibility: 'member' },
  { id: 'doc2', title: 'AD/ART PGRI (Revisi 2023)', size: '2.5 MB', url: '#', category: 'Organisasi', uploadDate: '2023-11-15', visibility: 'public' },
  { id: 'doc3', title: 'Surat Edaran Iuran Bulanan', size: '0.8 MB', url: '#', category: 'Keuangan', uploadDate: '2024-02-01', visibility: 'member' },
];

const DEFAULT_SOCIAL: SocialMediaSettings = {
  youtubeVideoId: 'ScMzIvxBSi4',
  instagramUrl: 'https://www.instagram.com/pgridigital/'
};

const DEFAULT_AGENDA: AgendaItem[] = [
  {
    id: "a1",
    day: "15",
    month: "SEP",
    event: "Seminar Pendidikan Abad 21",
    time: "08:00 - 15:00 WIB",
    description: "Peserta akan mendapatkan sertifikat 32JP. Wajib bagi anggota yang ditunjuk.",
    participants: []
  },
  {
    id: "a2",
    day: "20",
    month: "SEP",
    event: "Rapat Rutin Pengurus Cabang",
    time: "14:00 - Selesai",
    description: "Membahas progres program kerja semester ini.",
    participants: []
  }
];

const DEFAULT_NOTIFS: AppNotification[] = [
  { id: 'n1', title: 'Selamat Datang!', message: 'Selamat datang di Portal Digital PGRI Lubuk Sikaping. Akses semua layanan dalam satu genggaman.', time: 'Baru saja', isRead: false, type: 'success' },
  { id: 'n2', title: 'Warta Baru', message: 'PGRI Pasaman gelar seminar pendidikan digital. Klik menu berita untuk membaca selengkapnya.', time: '1 jam yang lalu', isRead: false, type: 'info' }
];

const getInitialState = <T,>(key: string, defaultValue: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [members, setMembers] = useState<Member[]>(() => getInitialState(STORAGE_KEY, []));
  const [transactions, setTransactions] = useState<Transaction[]>(() => getInitialState(FINANCE_KEY, []));
  const [certificates, setCertificates] = useState<Certificate[]>(() => getInitialState(CERT_KEY, []));
  const [news, setNews] = useState<NewsItem[]>(() => {
    const data = getInitialState(NEWS_KEY, DEFAULT_NEWS);
    return data.length === 0 ? DEFAULT_NEWS : data;
  });
  const [agenda, setAgenda] = useState<AgendaItem[]>(() => {
    const data = getInitialState(AGENDA_KEY, DEFAULT_AGENDA);
    return data.length === 0 ? DEFAULT_AGENDA : data;
  });
  const [chairperson, setChairperson] = useState<Chairperson>(() => {
    const chair = getInitialState(CHAIRPERSON_KEY, DEFAULT_CHAIRPERSON);
    return chair.name === 'DRS. H. AHMAD SYUKRI, M.Pd' ? DEFAULT_CHAIRPERSON : chair;
  });
  const [socialMedia, setSocialMedia] = useState<SocialMediaSettings>(() => getInitialState(SOCIAL_MEDIA_KEY, DEFAULT_SOCIAL));
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const data = getInitialState(DOCS_KEY, DEFAULT_DOCS);
    return data.length === 0 ? DEFAULT_DOCS : data;
  });
  
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [selectedNewsItem, setSelectedNewsItem] = useState<NewsItem | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [loggedInUsername, setLoggedInUsername] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showNotifTray, setShowNotifTray] = useState(false);
  const [isCloudReady, setIsCloudReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState<AppNotification[]>(() => getInitialState(NOTIF_KEY, DEFAULT_NOTIFS));

  // Determine the current member based on login
  const currentMember = Array.isArray(members) ? members.find(m => 
    m.nip === loggedInUsername || m.nuptk === loggedInUsername || m.fullName === loggedInUsername || m.id === loggedInUsername
  ) || null : null;

  // Utility to remove duplicates from array of objects by 'id'
  const deduplicate = <T extends { id: any }>(arr: T[]): T[] => {
    const seen = new Set();
    return arr.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  };

  // Initial Sync from Cloud
  useEffect(() => {
    const syncWithCloud = async () => {
      try {
        const status = await apiService.checkCloudStatus();
        setIsCloudReady(status.googleConfigured);
        
        if (status.googleConfigured) {
          // Fetch individually to prevent one empty sheet from breaking everything
          apiService.getMembers().then(data => { 
            if (data.length > 0) {
              const sanitizedData = data.map(m => ({ ...m, status: m.status || 'APPROVED' }));
              setMembers(deduplicate(sanitizedData)); 
            }
          }).catch(() => {});
          apiService.getTransactions().then(data => { if (data.length > 0) setTransactions(deduplicate(data)); }).catch(() => {});
          apiService.getNews().then(data => { if (data.length > 0) setNews(deduplicate(data)); }).catch(() => {});
          apiService.getAgenda().then(data => { if (data.length > 0) setAgenda(deduplicate(data)); }).catch(() => {});
          apiService.getDocuments().then(data => { if (data.length > 0) setDocuments(deduplicate(data)); }).catch(() => {});
          apiService.getCertificates().then(data => { if (data.length > 0) setCertificates(deduplicate(data)); }).catch(() => {});
          
          apiService.getSettings().then(data => {
            if (data && data.length > 0) {
              const cp = data.find((s: any) => s.id === 'chairperson');
              if (cp) setChairperson({ name: cp.name, nip: cp.nip, photoUrl: cp.photoUrl });
              
              const sm = data.find((s: any) => s.id === 'socialMedia');
              if (sm) setSocialMedia({ youtubeVideoId: sm.youtubeVideoId, instagramUrl: sm.instagramUrl });
            }
          }).catch(() => {});
        }
      } catch (err) {
        console.error("Cloud Sync check failed", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    syncWithCloud();
  }, []);

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(members)); }, [members]);
  useEffect(() => { localStorage.setItem(CERT_KEY, JSON.stringify(certificates)); }, [certificates]);
  useEffect(() => { localStorage.setItem(NEWS_KEY, JSON.stringify(news)); }, [news]);
  useEffect(() => { localStorage.setItem(AGENDA_KEY, JSON.stringify(agenda)); }, [agenda]);
  useEffect(() => { localStorage.setItem(CHAIRPERSON_KEY, JSON.stringify(chairperson)); }, [chairperson]);
  useEffect(() => { localStorage.setItem(FINANCE_KEY, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(SOCIAL_MEDIA_KEY, JSON.stringify(socialMedia)); }, [socialMedia]);
  useEffect(() => { localStorage.setItem(DOCS_KEY, JSON.stringify(documents)); }, [documents]);
  useEffect(() => { localStorage.setItem(NOTIF_KEY, JSON.stringify(notifications)); }, [notifications]);

  const addNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const newNotif: AppNotification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      time: 'Baru saja',
      isRead: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 19)]); // Keep last 20
  };

  const handleIssueCertificate = async (cert: Certificate) => {
    try {
      if (isCloudReady) await apiService.addCertificate(cert);
      setCertificates(prev => [cert, ...prev]);
      setToastMessage('Sertifikat Berhasil Diterbitkan! 🎓');
      addNotification('Sertifikat Diterbitkan', `Sertifikat untuk ${cert.memberName} telah berhasil dibuat.`, 'success');
    } catch (err) {
      console.error("Gagal simpan sertifikat ke Cloud", err);
      // rollback or optimistically keep? keep for now
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleDeleteCert = async (id: string) => {
    if (window.confirm('Hapus sertifikat ini?')) {
      try {
        if (isCloudReady) await apiService.deleteCertificate(id);
        setCertificates(prev => prev.filter(c => c.id !== id));
      } catch (err) {
        console.error("Gagal hapus sertifikat dari Cloud", err);
        setCertificates(prev => prev.filter(c => c.id !== id));
      }
    }
  };

  const handleRegisterOrUpdate = async (m: Member) => {
    try {
      // If cloud is ready, push to Google Sheets
      if (isCloudReady) {
        const existsInList = members.find(item => item.id === m.id);
        if (existsInList) {
          await apiService.updateMember(m.id, m);
        } else {
          await apiService.addMember(m);
        }
      }
      
      setMembers(prev => {
        const exists = prev.find(item => item.id === m.id);
        if (exists) {
          return prev.map(item => item.id === m.id ? m : item);
        }
        return [m, ...prev];
      });
      
      setEditingMember(null);
      setSelectedMember(m);
      setView(userRole ? 'dashboard' : 'landing');
      
      const msg = editingMember ? 'Data Anggota Diperbarui! ✅' : 'Pendaftaran Berhasil! Segera diproses Admin ✅';
      setToastMessage(msg);
      addNotification(editingMember ? 'Update Data' : 'Anggota Baru', `${m.fullName} telah ${editingMember ? 'diperbarui' : 'terdaftar'} di sistem.`, 'info');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    } catch (err) {
      console.error("Failed to save member to cloud:", err);
      alert("Pendaftaran berhasil disimpan di browser, namun gagal sinkron ke Cloud Google Sheets.");
    }
  };

  const handleLogin = (role: UserRole, username?: string) => {
    setUserRole(role);
    if (username) {
      setLoggedInUsername(username);
    }
    setView('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setLoggedInUsername(null);
    setView('landing');
  };

  const showNav = view !== 'landing' && view !== 'login' && view !== 'certificate-view';

  const handleJoinAgenda = (agendaId: string) => {
    if (!loggedInUsername) {
      alert("Harap lengkapi profil login Anda terlebih dahulu!");
      return;
    }
    
    const currentMember = members.find(m => m.nip === loggedInUsername || m.nuptk === loggedInUsername || m.fullName === loggedInUsername || m.id === loggedInUsername);
    const memberName = currentMember ? currentMember.fullName : loggedInUsername;
    const memberId = currentMember ? currentMember.id : loggedInUsername;

    setAgenda(prev => prev.map(a => {
      if (a.id === agendaId) {
        const parts = a.participants || [];
        if (parts.some(p => p.memberId === memberId)) {
          alert("Anda sudah terdaftar atau menunggu konfirmasi pada agenda ini.");
          return a;
        }
        addNotification('Agenda Diikuti', `Anda mendaftar pada ${a.event}. Menunggu konfirmasi admin.`, 'info');
        setToastMessage('Berhasil mendaftar! Menunggu konfirmasi admin ✅');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        return {
          ...a,
          participants: [...parts, { memberId: memberId, memberFullName: memberName, status: 'PENDING' }]
        };
      }
      return a;
    }));
  };

  const handleShareNews = (platform: string) => {
    if (!selectedNewsItem) return;
    const text = encodeURIComponent(`Baca berita: ${selectedNewsItem.title}`);
    const url = encodeURIComponent(window.location.href);

    if (platform === 'wa') {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'fb') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'x') {
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'copy') {
      navigator.clipboard.writeText(`${selectedNewsItem.title}\n${window.location.href}`);
      setToastMessage('Tautan berhasil disalin!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col w-full max-w-[500px] mx-auto bg-[#fcfdfe] shadow-2xl relative pb-24 overflow-x-hidden border-x border-slate-100 sm:rounded-[40px] sm:my-8 sm:h-[92vh] sm:min-h-[700px] print:max-w-none print:shadow-none print:bg-white print:border-none print:pb-0 print:my-0 print:h-auto print:rounded-none">
      {showNav && (
        <>
          <Header 
            onLogout={handleLogout} 
            onSettings={() => setView('settings')}
            onMenuClick={() => setIsDrawerOpen(true)}
            onNotificationsClick={() => setShowNotifTray(true)}
            hasUnreadNotifications={notifications.some(n => !n.isRead)}
            className="no-print" 
          />
          <MobileDrawer 
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
            currentView={view}
            setView={setView}
            onLogout={handleLogout}
            userRole={userRole}
          />
          {showNotifTray && (
            <NotificationTray 
              notifications={notifications}
              onClose={() => setShowNotifTray(false)}
              onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))}
              onClearAll={() => { if(window.confirm('Hapus semua notifikasi?')) setNotifications([]); }}
            />
          )}
        </>
      )}
      
      <main className={`flex-1 overflow-y-auto ${!showNav ? 'pb-0' : 'px-5 pt-6'} print:p-0`}>
        {view === 'landing' && (
          <LandingPage 
            onGetStarted={() => setView('login')} 
            socialMedia={socialMedia} 
            news={news} 
            certificates={certificates}
            documents={documents}
            chairperson={chairperson}
            onCheckCert={() => setView('certificates')}
            onVerifyCert={(cert) => { setSelectedCert(cert); setView('certificate-view'); }}
            onViewAllNews={() => setView('news-list')}
            onViewNewsDetail={(item) => { setSelectedNewsItem(item); setView('news-detail'); }}
          />
        )}

        {view === 'login' && (
          <LoginPage onLogin={handleLogin} onBack={() => setView('landing')} onRegister={() => setView('registration')} />
        )}

        {view === 'dashboard' && (
          <Dashboard 
            members={members} 
            news={news} 
            agenda={agenda} 
            documents={documents}
            certificates={certificates}
            onRegisterClick={() => setView('registration')} 
            onVerifyCert={(cert) => { setSelectedCert(cert); setView('certificate-view'); }}
            setView={setView} 
            userRole={userRole} 
            loggedInUsername={loggedInUsername}
            onJoinAgenda={handleJoinAgenda}
          />
        )}

        {view === 'registration' && (
          <RegistrationForm 
            initialData={editingMember || undefined}
            existingMembers={members}
            onSubmit={handleRegisterOrUpdate} 
            onCancel={() => { setEditingMember(null); setView(userRole ? 'dashboard' : 'landing'); }} 
          />
        )}

        {view === 'list' && (
          <MemberList 
            members={members.filter(m => m.status === MemberStatus.APPROVED || m.status === MemberStatus.PENDING)} 
            onDelete={(id) => setMembers(prev => prev.filter(m => m.id !== id))} 
            onViewCard={(m) => { setSelectedMember(m); setView('card'); }} 
            chairperson={chairperson}
          />
        )}

        {view === 'management' && (userRole === 'admin' || userRole === 'treasurer') && (
          <Management 
            members={members} 
            chairperson={chairperson}
            transactions={transactions}
            news={news}
            agenda={agenda}
            documents={documents}
            certificates={certificates}
            socialMedia={socialMedia}
            userRole={userRole}
            onUpdateStatus={async (id, s) => {
              try {
                if (isCloudReady) await apiService.updateMember(id, { status: s });
                setMembers(prev => prev.map(m => m.id === id ? {...m, status: s} : m));
              } catch (err) {
                console.error("Gagal sinkronisasi status ke Cloud", err);
              }
            }} 
            onDelete={(id) => setMembers(prev => prev.filter(m => m.id !== id))}
            onUpdateChairperson={async (c) => {
              setChairperson(c);
              try {
                if (isCloudReady) {
                  await apiService.updateSetting('chairperson', { ...c, id: 'chairperson' }).catch(() => 
                    apiService.addSetting({ ...c, id: 'chairperson' })
                  );
                }
              } catch (err) {
                console.error("Gagal simpan data ketua ke Cloud", err);
              }
            }}
            onUpdateSocialMedia={setSocialMedia}
            onSaveSettings={async () => {
              try {
                if (isCloudReady) {
                  await apiService.updateSetting('socialMedia', { ...socialMedia, id: 'socialMedia' }).catch(() => 
                    apiService.addSetting({ ...socialMedia, id: 'socialMedia' })
                  );
                }
              } catch (err) {
                console.error("Gagal simpan pengaturan media ke Cloud", err);
              }
            }}
            onAddTransaction={async (t) => {
              try {
                if (isCloudReady) await apiService.addTransaction(t);
                setTransactions(prev => [t, ...prev]);
              } catch (err) {
                console.error("Cloud Save failed", err);
                setTransactions(prev => [t, ...prev]);
              }
            }}
            onDeleteTransaction={async (id) => {
              try {
                if (isCloudReady) await apiService.deleteTransaction(id);
                setTransactions(prev => prev.filter(t => t.id !== id));
              } catch (err) {
                console.error("Gagal hapus transaksi dari Cloud", err);
                setTransactions(prev => prev.filter(t => t.id !== id)); // optimistically remove
              }
            }}
            onSaveNews={async (n) => {
              try {
                if (isCloudReady) {
                  const existsOnCloud = news.find(item => item.id === n.id);
                  if (existsOnCloud) {
                    await apiService.updateNews(n.id, n);
                  } else {
                    await apiService.addNews(n);
                  }
                }
                setNews(prev => {
                  const exists = prev.find(item => item.id === n.id);
                  if (exists) return prev.map(item => item.id === n.id ? n : item);
                  return [n, ...prev];
                });
              } catch (err) {
                console.error("Gagal simpan berita ke Cloud", err);
              }
            }}
            onDeleteNews={async (id) => {
              try {
                if (isCloudReady) await apiService.deleteNews(id);
                setNews(prev => prev.filter(n => n.id !== id));
              } catch (err) {
                console.error("Gagal hapus berita dari Cloud", err);
                setNews(prev => prev.filter(n => n.id !== id));
              }
            }}
            onSaveAgenda={async (a) => {
              try {
                if (isCloudReady) {
                  const existsOnCloud = agenda.find(item => item.id === a.id);
                  if (existsOnCloud) {
                    await apiService.updateAgenda(a.id, a);
                  } else {
                    await apiService.addAgenda(a);
                  }
                }
                setAgenda(prev => {
                  const exists = prev.find(item => item.id === a.id);
                  if (exists) return prev.map(item => item.id === a.id ? a : item);
                  return [a, ...prev];
                });
              } catch (err) {
                console.error("Gagal simpan agenda ke Cloud", err);
              }
            }}
            onDeleteAgenda={async (id) => {
              try {
                if (isCloudReady) await apiService.deleteAgenda(id);
                setAgenda(prev => prev.filter(a => a.id !== id));
              } catch (err) {
                console.error("Gagal hapus agenda dari Cloud", err);
                setAgenda(prev => prev.filter(a => a.id !== id));
              }
            }}
            onSaveDocument={async (doc) => {
              try {
                if (isCloudReady) {
                  const existsOnCloud = documents.find(item => item.id === doc.id);
                  if (existsOnCloud) {
                    await apiService.updateDocument(doc.id, doc);
                  } else {
                    await apiService.addDocument(doc);
                  }
                }
                setDocuments(prev => {
                  const exists = prev.find(item => item.id === doc.id);
                  if (exists) return prev.map(item => item.id === doc.id ? doc : item);
                  return [doc, ...prev];
                });
              } catch (err) {
                console.error("Gagal simpan dokumen ke Cloud", err);
              }
            }}
            onDeleteDocument={async (id) => {
              try {
                if (isCloudReady) await apiService.deleteDocument(id);
                setDocuments(prev => prev.filter(d => d.id !== id));
              } catch (err) {
                console.error("Gagal hapus dokumen dari Cloud", err);
                setDocuments(prev => prev.filter(d => d.id !== id));
              }
            }}
            onIssueCert={handleIssueCertificate}
            onDeleteCert={handleDeleteCert}
          />
        )}

        {view === 'certificates' && (
           <div className="space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setView(userRole ? 'dashboard' : 'landing')} className="p-2 bg-white border border-slate-100 rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Sertifikat Digital</h2>
              </div>
              
              {userRole === 'admin' || userRole === 'treasurer' ? (
                // Administrator view: see all certificates
                <div className="space-y-4">
                   {certificates.length > 0 ? certificates.map(cert => (
                     <div key={cert.id} onClick={() => { setSelectedCert(cert); setView('certificate-view'); }} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-red-200 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg></div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cert.certificateNumber}</p>
                            <h4 className="text-sm font-bold text-slate-800 leading-tight">{cert.agendaTitle}</h4>
                            <p className="text-[9px] font-bold text-red-600 uppercase mt-1">{cert.memberName}</p>
                          </div>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                     </div>
                   )) : (
                     <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-slate-100">
                        <p className="text-xs font-black text-slate-300 uppercase tracking-widest">Belum ada sertifikat diterbitkan</p>
                     </div>
                   )}
                </div>
              ) : (
                // Member view: Only show their own certificates
                <div className="space-y-4">
                   {currentMember && certificates.filter(c => c.memberId === currentMember.id).length > 0 ? certificates.filter(c => c.memberId === currentMember.id).map(cert => (
                     <div key={cert.id} onClick={() => { setSelectedCert(cert); setView('certificate-view'); }} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-red-200 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg></div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cert.certificateNumber}</p>
                            <h4 className="text-sm font-bold text-slate-800 leading-tight">{cert.agendaTitle}</h4>
                            <p className="text-[9px] font-bold text-emerald-600 uppercase mt-1">Milik Anda</p>
                          </div>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                     </div>
                   )) : (
                     <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-slate-100">
                        <p className="text-xs font-black text-slate-300 uppercase tracking-widest leading-relaxed">
                          {currentMember ? 'Anda belum memiliki sertifikat digital.' : 'Silahkan update data profil / hubungi Admin jika Anda merasa ini keliru.'}
                        </p>
                     </div>
                   )}
                </div>
              )}
           </div>
        )}

        {view === 'certificate-view' && selectedCert && (
          <div className="flex flex-col items-center py-6">
             <button onClick={() => setView('certificates')} className="mb-10 px-6 py-3 bg-white border border-slate-200 shadow-sm rounded-full no-print font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Kembali
             </button>
             <CertificateCard certificate={selectedCert} chairperson={chairperson} />
             <div className="mt-12 no-print w-full px-8">
                <button onClick={() => window.print()} className="w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                   CETAK SERTIFIKAT
                </button>
             </div>
          </div>
        )}

        {view === 'reports' && <Reports members={members} transactions={transactions} />}
        {view === 'settings' && <Settings onBack={() => setView('dashboard')} userRole={userRole} />}
        {view === 'card' && (
          <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-full flex justify-start no-print">
              <button 
                onClick={() => setView(userRole ? 'dashboard' : 'landing')} 
                className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-[#1a2b4b] hover:bg-slate-50 transition-all shadow-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
                Kembali
              </button>
            </div>
            {selectedMember ? (
              <MemberCard 
                member={selectedMember} 
                chairperson={chairperson} 
                onEdit={(m) => { setEditingMember(m); setView('registration'); }}
              />
            ) : currentMember ? (
              <MemberCard 
                member={currentMember} 
                chairperson={chairperson} 
                onEdit={(m) => { setEditingMember(m); setView('registration'); }}
              />
            ) : (
              <div className="text-center py-20 w-full bg-white rounded-[40px] border-2 border-dashed border-slate-100 px-6">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2h6a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-4 0h4" />
                   </svg>
                </div>
                <p className="text-slate-400 font-bold text-sm leading-relaxed mb-4">
                  Akun Anda belum memiliki Kartu Anggota yang terkait.
                </p>
                <button 
                  onClick={() => setView('registration')} 
                  className="px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-red-100 transition-all"
                >
                  Update Profil/Pendaftaran
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'news-list' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
             <div className="flex items-center gap-4 mb-8">
               <button onClick={() => setView('landing')} className="p-2 bg-white border border-slate-100 rounded-xl"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
               <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Warta Pendidikan</h2>
             </div>
             
             <div className="grid grid-cols-1 gap-6">
                {news.length > 0 ? news.map(item => (
                  <div key={item.id} onClick={() => { setSelectedNewsItem(item); setView('news-detail'); }} className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden group cursor-pointer hover:shadow-xl hover:border-red-100 transition-all">
                    <div className="h-48 relative overflow-hidden"><img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-all" /><div className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">{item.category}</div></div>
                    <div className="p-6"><div className="flex items-center gap-2 mb-2"><span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</span></div><h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-red-600 transition-all">{item.title}</h3></div>
                  </div>
                )) : (
                  <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-slate-100">
                     <p className="text-xs font-black text-slate-300 uppercase tracking-widest">Belum ada warta diterbitkan</p>
                  </div>
                )}
             </div>
          </div>
        )}

        {view === 'news-detail' && selectedNewsItem && (
          <div className="animate-in slide-in-from-bottom-4 duration-300 bg-white min-h-full rounded-[40px] border border-slate-100 shadow-sm overflow-hidden pb-10">
             <div className="relative h-72">
                <button onClick={() => setView('news-list')} className="absolute top-6 left-6 z-10 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <img src={selectedNewsItem.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="flex items-center gap-3 mb-3">
                      <span className="bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">{selectedNewsItem.category}</span>
                      <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">{selectedNewsItem.date}</span>
                   </div>
                   <h2 className="text-2xl font-black text-white leading-tight">{selectedNewsItem.title}</h2>
                </div>
             </div>
             <div className="p-8 text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">
                {selectedNewsItem.content || 'Pihak redaksi belum menambahkan uraian konten untuk berita ini.'}
             </div>
             <div className="px-8 pb-8">
                <div className="pt-6 border-t border-slate-100 border-dashed">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Bagikan Warta Ini</p>
                   <div className="flex items-center gap-3">
                      <button onClick={() => handleShareNews('wa')} className="w-10 h-10 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                      </button>
                      <button onClick={() => handleShareNews('fb')} className="w-10 h-10 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                      </button>
                      <button onClick={() => handleShareNews('x')} className="w-10 h-10 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors">
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                      </button>
                      <button onClick={() => handleShareNews('copy')} className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 border border-slate-200 flex items-center justify-center hover:bg-slate-100 hover:text-slate-600 transition-colors ml-auto">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        )}
      </main>

      {showToast && (
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 z-[100]">
          {toastMessage}
        </div>
      )}

      {showNav && <BottomNav currentView={view} setView={setView} userRole={userRole} pendingCount={members.filter(m => m.status === MemberStatus.PENDING).length} />}
      <ChatAssistant />
    </div>
  );
};

export default App;
