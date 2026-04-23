
import React, { useState, useMemo, useEffect } from 'react';
import { Member, MemberStatus, Transaction, TransactionType, TransactionCategory, Chairperson, SocialMediaSettings, UserRole, NewsItem, AgendaItem, Certificate, SchoolLevel, DocumentItem } from '../types';
import { DEFAULT_AVATAR } from '../constants';

interface ManagementProps {
  members: Member[];
  chairperson: Chairperson;
  transactions: Transaction[];
  news: NewsItem[];
  agenda: AgendaItem[];
  documents: DocumentItem[];
  certificates: Certificate[];
  socialMedia: SocialMediaSettings;
  userRole: UserRole;
  onUpdateStatus: (id: string, status: MemberStatus) => void;
  onDelete: (id: string) => void;
  onUpdateChairperson: (data: Chairperson) => void;
  onUpdateSocialMedia: (data: SocialMediaSettings) => void;
  onSaveSettings?: () => void;
  onAddTransaction: (transaction: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
  onSaveNews: (item: NewsItem) => void;
  onDeleteNews: (id: string) => void;
  onSaveAgenda: (item: AgendaItem) => void;
  onDeleteAgenda: (id: string) => void;
  onSaveDocument: (item: DocumentItem) => void;
  onDeleteDocument: (id: string) => void;
  onIssueCert: (cert: Certificate) => void;
  onDeleteCert: (id: string) => void;
}

export const Management: React.FC<ManagementProps> = ({ 
  members, 
  chairperson, 
  transactions,
  news,
  agenda,
  documents,
  certificates,
  socialMedia,
  userRole,
  onUpdateStatus, 
  onDelete, 
  onUpdateChairperson,
  onUpdateSocialMedia,
  onSaveSettings,
  onAddTransaction,
  onDeleteTransaction,
  onSaveNews,
  onDeleteNews,
  onSaveAgenda,
  onDeleteAgenda,
  onSaveDocument,
  onDeleteDocument,
  onIssueCert,
  onDeleteCert
}) => {
  const tabs = useMemo(() => {
    if (userRole === 'treasurer') {
      return [
        { id: 'finance', label: 'Kas & Iuran', icon: '💰' },
        { id: 'certificates', label: 'Sertifikat', icon: '🎓' }
      ];
    }
    return [
      { id: 'approvals', label: 'Verifikasi', icon: '📋' },
      { id: 'certificates', label: 'Sertifikat', icon: '🎓' },
      { id: 'finance', label: 'Keuangan', icon: '💰' },
      { id: 'news', label: 'Berita', icon: '📰' },
      { id: 'agenda', label: 'Agenda', icon: '📅' },
      { id: 'docs', label: 'Dokumen', icon: '📂' },
      { id: 'chairperson', label: 'Pimpinan', icon: '🖋️' },
      { id: 'media', label: 'Media', icon: '📱' }
    ];
  }, [userRole]);

  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [chairFormData, setChairFormData] = useState<Chairperson>(chairperson);
  const [financeSubTab, setFinanceSubTab] = useState<'cash' | 'dues'>('cash');
  const [cashTypeFilter, setCashTypeFilter] = useState<'ALL' | TransactionType>('ALL');
  const [cashCategoryFilter, setCashCategoryFilter] = useState<'ALL' | string>('ALL');
  const [cashDateFilter, setCashDateFilter] = useState<'ALL' | 'THIS_MONTH' | 'THIS_YEAR'>('ALL');
  
  // States for Iuran
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [duesLevelFilter, setDuesLevelFilter] = useState<SchoolLevel | 'ALL'>('ALL');
  const [duesStatusFilter, setDuesStatusFilter] = useState<'ALL' | 'PAID' | 'UNPAID'>('ALL');

  const [showCertForm, setShowCertForm] = useState(false);
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [newsFormData, setNewsFormData] = useState({
    title: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    image: '',
    content: ''
  });

  const [showAgendaForm, setShowAgendaForm] = useState(false);
  const [editingAgenda, setEditingAgenda] = useState<AgendaItem | null>(null);
  const [agendaFormData, setAgendaFormData] = useState<{
    day: string;
    month: string;
    event: string;
    time: string;
    description: string;
    syllabus: { topic: string; hours: number }[];
  }>({
    day: '',
    month: '',
    event: '',
    time: '',
    description: '',
    syllabus: []
  });

  const [showDocForm, setShowDocForm] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);
  const [docFormData, setDocFormData] = useState<{
    title: string;
    size: string;
    url: string;
    category: string;
    visibility: 'public' | 'member';
  }>({
    title: '',
    size: '',
    url: '',
    category: '',
    visibility: 'member'
  });

  const [certFormData, setCertFormData] = useState<Partial<Certificate>>({
    hours: 32,
    grade: 'Sangat Baik',
    syllabus: [{ topic: 'Kebijakan Pendidikan Digital', hours: 4 }, { topic: 'Implementasi Kurikulum Merdeka', hours: 8 }]
  });

  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNews) {
      onSaveNews({ ...editingNews, ...newsFormData });
    } else {
      onSaveNews({
        id: Math.random().toString(36).substr(2, 9),
        ...newsFormData
      });
    }
    setShowNewsForm(false);
    setEditingNews(null);
    setNewsFormData({ title: '', category: '', date: new Date().toISOString().split('T')[0], image: '', content: '' });
  };

  const handleSaveAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAgenda) {
      onSaveAgenda({ ...editingAgenda, ...agendaFormData });
    } else {
      onSaveAgenda({
        id: Math.random().toString(36).substr(2, 9),
        ...agendaFormData
      });
    }
    setShowAgendaForm(false);
    setEditingAgenda(null);
    setAgendaFormData({ day: '', month: '', event: '', time: '', description: '' });
  };

  useEffect(() => {
    setChairFormData(chairperson);
  }, [chairperson]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleUpdateChairperson = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateChairperson(chairFormData);
    setToast({ message: 'Data Pimpinan berhasil diperbarui!', type: 'success' });
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDoc) {
      onSaveDocument({ ...editingDoc, ...docFormData });
    } else {
      onSaveDocument({
        id: Math.random().toString(36).substr(2, 9),
        ...docFormData,
        size: docFormData.size || '1.0 MB',
        uploadDate: new Date().toISOString().split('T')[0]
      });
    }
    setShowDocForm(false);
    setEditingDoc(null);
    setDocFormData({ title: '', size: '', url: '', category: '', visibility: 'member' });
  };

  const approvedMembers = useMemo(() => members.filter(m => m.status === MemberStatus.APPROVED), [members]);

  // Iuran Status Calculation
  const duesReport = useMemo(() => {
    return approvedMembers.map(member => {
      const paid = transactions.some(t => {
        const d = new Date(t.date);
        return t.memberId === member.id && 
               t.category === TransactionCategory.IURAN_WAJIB &&
               d.getMonth() === selectedMonth &&
               d.getFullYear() === selectedYear;
      });
      return { ...member, isPaid: paid };
    }).filter(m => {
      const matchesLevel = duesLevelFilter === 'ALL' || m.level === duesLevelFilter;
      const matchesStatus = duesStatusFilter === 'ALL' || (duesStatusFilter === 'PAID' ? m.isPaid : !m.isPaid);
      return matchesLevel && matchesStatus;
    });
  }, [approvedMembers, transactions, selectedMonth, selectedYear, duesLevelFilter, duesStatusFilter]);

  const handlePayDues = (member: Member) => {
    const amount = 8000; // Default iuran amount
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: TransactionType.INCOME,
      category: TransactionCategory.IURAN_WAJIB,
      amount,
      date: new Date(selectedYear, selectedMonth, 15).toISOString(),
      description: `Iuran Wajib ${monthNames[selectedMonth]} ${selectedYear}`,
      memberId: member.id,
      memberName: member.fullName
    };
    onAddTransaction(newTransaction);
  };

  const handleIssueCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certFormData.memberId || !certFormData.agendaId) return;

    const member = members.find(m => m.id === certFormData.memberId);
    const agendaItem = agenda.find(a => a.id === certFormData.agendaId);

    const newCert: Certificate = {
      id: Math.random().toString(36).substr(2, 9),
      certificateNumber: `LBS/CERT/${new Date().getFullYear()}/${Math.floor(Math.random() * 9999)}`,
      memberId: member!.id,
      memberName: member!.fullName,
      agendaId: agendaItem!.id,
      agendaTitle: agendaItem!.event,
      issueDate: new Date().toISOString(),
      hours: certFormData.hours || (agendaItem?.syllabus?.reduce((acc, curr) => acc + curr.hours, 0) || 32),
      grade: certFormData.grade || 'Sangat Baik',
      syllabus: certFormData.syllabus || agendaItem?.syllabus || []
    };

    onIssueCert(newCert);
    setShowCertForm(false);
  };

  const onAgendaSelect = (agendaId: string) => {
    const selected = agenda.find(a => a.id === agendaId);
    if (selected) {
      const totalHours = selected.syllabus?.reduce((acc, curr) => acc + curr.hours, 0) || 32;
      setCertFormData(prev => ({
        ...prev,
        agendaId,
        hours: totalHours,
        syllabus: selected.syllabus || []
      }));
    } else {
      setCertFormData(prev => ({ ...prev, agendaId }));
    }
  };

  const { filteredTransactions, filteredTotals, uniqueCategories } = useMemo(() => {
    let filtered = transactions;
    
    if (cashTypeFilter !== 'ALL') {
      filtered = filtered.filter(t => t.type === cashTypeFilter);
    }
    
    if (cashCategoryFilter !== 'ALL') {
      filtered = filtered.filter(t => t.category === cashCategoryFilter);
    }
    
    if (cashDateFilter !== 'ALL') {
      const now = new Date();
      filtered = filtered.filter(t => {
        const d = new Date(t.date);
        if (cashDateFilter === 'THIS_MONTH') {
          return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        }
        if (cashDateFilter === 'THIS_YEAR') {
          return d.getFullYear() === now.getFullYear();
        }
        return true;
      });
    }

    const sortedFiltered = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    const income = sortedFiltered.filter(t => t.type === TransactionType.INCOME).reduce((acc, curr) => acc + curr.amount, 0);
    const expense = sortedFiltered.filter(t => t.type === TransactionType.EXPENSE).reduce((acc, curr) => acc + curr.amount, 0);
    
    const cats = Array.from(new Set(transactions.map(t => t.category)));
    
    return {
      filteredTransactions: sortedFiltered,
      filteredTotals: { income, expense, balance: income - expense },
      uniqueCategories: cats
    };
  }, [transactions, cashTypeFilter, cashCategoryFilter, cashDateFilter]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <h2 className="text-3xl font-black text-[#1a2b4b] uppercase tracking-tight px-1">Manajemen Pusat</h2>

      {/* Main Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl sticky top-20 z-30 shadow-sm border border-slate-200/50 overflow-x-auto no-scrollbar">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`shrink-0 flex-1 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${activeTab === tab.id ? 'bg-white shadow-md text-red-600' : 'text-slate-400'}`}>
            <span className="text-xs">{tab.icon}</span><span className="whitespace-nowrap">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {/* FINANCE TAB WITH SUB-TABS */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
              <button onClick={() => setFinanceSubTab('cash')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${financeSubTab === 'cash' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}>Alur Kas</button>
              <button onClick={() => setFinanceSubTab('dues')} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${financeSubTab === 'dues' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}>Iuran Anggota</button>
            </div>

            {financeSubTab === 'cash' ? (
              <div className="space-y-6">
                <div className="bg-slate-900 p-7 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1">Total {cashDateFilter === 'ALL' && cashTypeFilter === 'ALL' && cashCategoryFilter === 'ALL' ? 'Saldo Organisasi' : 'Sesuai Filter'}</p>
                  <h3 className="text-4xl font-black tracking-tighter">{formatCurrency(filteredTotals.balance)}</h3>
                  <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mb-1">Pemasukan</p>
                      <p className="text-sm font-black">{formatCurrency(filteredTotals.income)}</p>
                    </div>
                    <div>
                      <p className="text-[8px] font-black text-red-400 uppercase tracking-widest mb-1">Pengeluaran</p>
                      <p className="text-sm font-black">{formatCurrency(filteredTotals.expense)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Tipe</label>
                      <select value={cashTypeFilter} onChange={e => setCashTypeFilter(e.target.value as any)} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        <option value="ALL">Semua Tipe</option>
                        <option value={TransactionType.INCOME}>Pemasukan (INCOME)</option>
                        <option value={TransactionType.EXPENSE}>Pengeluaran (EXPENSE)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Kategori</label>
                      <select value={cashCategoryFilter} onChange={e => setCashCategoryFilter(e.target.value)} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        <option value="ALL">Semua Kategori</option>
                        {uniqueCategories.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Periode Waktu</label>
                      <select value={cashDateFilter} onChange={e => setCashDateFilter(e.target.value as any)} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        <option value="ALL">Semua Waktu</option>
                        <option value="THIS_MONTH">Bulan Ini</option>
                        <option value="THIS_YEAR">Tahun Ini</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Riwayat Transaksi ({filteredTransactions.length})</h3>
                    <button onClick={() => setShowTransactionForm(!showTransactionForm)} className="text-[10px] font-black text-red-600 uppercase tracking-widest">+ Tambah</button>
                  </div>
                  {filteredTransactions.length > 0 ? filteredTransactions.slice(0, 50).map(t => (
                    <div key={t.id} className="bg-white p-4 rounded-3xl border border-slate-50 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black ${t.type === TransactionType.INCOME ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{t.type === TransactionType.INCOME ? '+' : '-'}</div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-black text-slate-800 uppercase truncate pr-2" title={t.memberName || t.category.replace(/_/g, ' ')}>{t.memberName || t.category.replace(/_/g, ' ')}</p>
                          <p className="text-[8px] text-slate-400 font-bold uppercase">{new Date(t.date).toLocaleDateString('id-ID')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className={`shrink-0 text-[12px] font-black ${t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-red-600'}`}>{formatCurrency(t.amount)}</p>
                        {(userRole === 'admin' || userRole === 'treasurer') && (
                          <button 
                            onClick={() => {
                              if (window.confirm('Hapus transaksi ini? Data akan dihapus secara permanen.')) {
                                onDeleteTransaction(t.id);
                              }
                            }} 
                            className="p-2 text-slate-300 hover:text-red-600 transition-colors bg-slate-50 hover:bg-red-50 rounded-xl"
                            title="Hapus Transaksi"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  )) : (
                    <div className="text-center p-8 bg-slate-50 rounded-3xl border border-slate-100">
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Tidak ada transaksi ditemukan</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                {/* Iuran Filters */}
                <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Bulan</label>
                      <select value={selectedMonth} onChange={e => setSelectedMonth(Number(e.target.value))} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        {monthNames.map((name, i) => <option key={i} value={i}>{name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Tahun</label>
                      <select value={selectedYear} onChange={e => setSelectedYear(Number(e.target.value))} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        {[2023, 2024, 2025].map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Jenjang</label>
                      <select value={duesLevelFilter} onChange={e => setDuesLevelFilter(e.target.value as any)} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        <option value="ALL">Semua</option>
                        <option value={SchoolLevel.SLB}>SLB</option>
                        <option value={SchoolLevel.TK}>TK</option>
                        <option value={SchoolLevel.SD}>SD</option>
                        <option value={SchoolLevel.SLTP}>SLTP</option>
                        <option value={SchoolLevel.SLTA}>SLTA</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] font-black text-slate-400 uppercase ml-2">Status Bayar</label>
                      <select value={duesStatusFilter} onChange={e => setDuesStatusFilter(e.target.value as any)} className="w-full bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold">
                        <option value="ALL">Semua</option>
                        <option value="PAID">Sudah Bayar</option>
                        <option value="UNPAID">Belum Bayar</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Daftar Anggota ({duesReport.length})</p>
                    <p className="text-[9px] font-black text-red-600 uppercase tracking-widest">Nominal: Rp 8.000</p>
                  </div>
                  {duesReport.length > 0 ? duesReport.map(member => (
                    <div key={member.id} className="bg-white p-4 rounded-3xl border border-slate-50 flex items-center justify-between shadow-sm group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center text-slate-300">
                          {member.photoUrl ? (
                            <img src={member.photoUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                          )}
                        </div>
                        <div>
                          <p className="text-[11px] font-black text-slate-800 uppercase truncate max-w-[140px]">{member.fullName}</p>
                          <p className="text-[8px] text-slate-400 font-bold uppercase truncate max-w-[120px]">{member.schoolName}</p>
                        </div>
                      </div>
                      {member.isPaid ? (
                        <div className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                          Lunas
                        </div>
                      ) : (
                        <button 
                          onClick={() => handlePayDues(member)}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-widest hover:from-purple-700 hover:to-blue-700 active:scale-95 transition-all shadow-lg shadow-purple-100"
                        >
                          Bayar
                        </button>
                      )}
                    </div>
                  )) : (
                    <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400 bg-white rounded-3xl border-2 border-dashed border-slate-100">Data Tidak Ditemukan</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
             <button onClick={() => setShowCertForm(!showCertForm)} className="w-full bg-red-600 text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                Terbitkan Sertifikat
             </button>

             {showCertForm && (
               <form onSubmit={handleIssueCert} className="bg-white p-8 rounded-[32px] border-2 border-red-50 shadow-2xl space-y-4 animate-in slide-in-from-top-4 duration-300">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pilih Anggota</label>
                    <select required value={certFormData.memberId} onChange={e => setCertFormData({...certFormData, memberId: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold">
                       <option value="">-- Pilih Nama --</option>
                       {approvedMembers.map(m => <option key={m.id} value={m.id}>{m.fullName}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pilih Pelatihan/Agenda</label>
                    <select required value={certFormData.agendaId} onChange={e => onAgendaSelect(e.target.value)} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold">
                       <option value="">-- Pilih Agenda --</option>
                       {agenda.map(a => <option key={a.id} value={a.id}>{a.event}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Jam (JP)</label>
                      <input type="number" value={certFormData.hours} onChange={e => setCertFormData({...certFormData, hours: Number(e.target.value)})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Predikat</label>
                      <input type="text" value={certFormData.grade} onChange={e => setCertFormData({...certFormData, grade: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">Simpan & Terbitkan</button>
               </form>
             )}

             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Riwayat Sertifikat</h3>
                {certificates.length > 0 ? certificates.map(cert => (
                  <div key={cert.id} className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg></div>
                       <div>
                          <p className="text-[11px] font-black text-slate-900 uppercase truncate max-w-[150px]">{cert.memberName}</p>
                          <p className="text-[8px] text-slate-400 font-bold uppercase truncate max-w-[150px]">{cert.agendaTitle}</p>
                       </div>
                    </div>
                    <button onClick={() => onDeleteCert(cert.id)} className="p-2 text-slate-300 hover:text-red-600 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                  </div>
                )) : <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400">Belum ada sertifikat diterbitkan</div>}
             </div>
          </div>
        )}

        {/* APPROVALS TAB */}
        {activeTab === 'approvals' && (
           <div className="space-y-4">
              {members.filter(m => m.status === MemberStatus.PENDING).map(m => (
                <div key={m.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      {m.photoUrl ? (
                        <img src={m.photoUrl} className="w-12 h-12 rounded-2xl object-cover" alt="" />
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </div>
                      )}
                      <div><p className="text-sm font-bold text-slate-900">{m.fullName}</p><p className="text-[10px] text-slate-400">{m.schoolName}</p></div>
                   </div>
                   <div className="flex gap-2">
                      <button onClick={() => onUpdateStatus(m.id, MemberStatus.APPROVED)} className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></button>
                      <button onClick={() => onUpdateStatus(m.id, MemberStatus.REJECTED)} className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
                   </div>
                </div>
              ))}
              {members.filter(m => m.status === MemberStatus.PENDING).length === 0 && (
                <div className="text-center py-16 bg-white rounded-[32px] border-2 border-dashed border-slate-100 opacity-50">
                   <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.2em]">Antrian verifikasi kosong</p>
                </div>
              )}
           </div>
        )}

        {/* CHAIRPERSON TAB */}
        {activeTab === 'chairperson' && (
          <form onSubmit={handleUpdateChairperson} className="space-y-6">
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Edit Data Pimpinan</h3>
                <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Ketua Cabang</label>
                  <input type="text" required value={chairFormData.name} onChange={e => setChairFormData({...chairFormData, name: e.target.value})} className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl font-bold text-slate-800 focus:ring-4 focus:ring-red-100 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NIP Ketua</label>
                  <input type="text" required value={chairFormData.nip} onChange={e => setChairFormData({...chairFormData, nip: e.target.value})} className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl font-bold text-slate-800 focus:ring-4 focus:ring-red-100 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">URL Foto Profil</label>
                  <input type="text" placeholder="https://..." value={chairFormData.photoUrl || ''} onChange={e => setChairFormData({...chairFormData, photoUrl: e.target.value})} className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl font-bold text-slate-800 focus:ring-4 focus:ring-red-100 outline-none transition-all" />
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-slate-800 transition-all active:scale-[0.98]">
                Simpan Perubahan
              </button>
            </div>

            <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100">
               <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shrink-0 shadow-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700 leading-tight mb-1">Preview Kartu</p>
                    <p className="text-[10px] text-slate-400 font-medium">Data ini akan muncul sebagai tandatangan digital di bagian belakang Kartu Anggota Digital.</p>
                  </div>
               </div>
            </div>
          </form>
        )}

        {/* NEWS TAB */}
        {activeTab === 'news' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
             <button onClick={() => { setEditingNews(null); setShowNewsForm(!showNewsForm); }} className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                Tambah Berita Baru
             </button>

             {showNewsForm && (
               <form onSubmit={handleSaveNews} className="bg-white p-8 rounded-[32px] border-2 border-slate-100 shadow-xl space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Judul Berita</label>
                    <input type="text" required value={newsFormData.title} onChange={e => setNewsFormData({...newsFormData, title: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kategori</label>
                      <input type="text" required value={newsFormData.category} onChange={e => setNewsFormData({...newsFormData, category: e.target.value})} placeholder="Cth: Pendidikan" className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal</label>
                      <input type="date" required value={newsFormData.date} onChange={e => setNewsFormData({...newsFormData, date: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">URL Gambar</label>
                    <input type="url" required value={newsFormData.image} onChange={e => setNewsFormData({...newsFormData, image: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Konten / Ringkasan</label>
                    <textarea rows={3} value={newsFormData.content} onChange={e => setNewsFormData({...newsFormData, content: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setShowNewsForm(false); setEditingNews(null); }} className="flex-1 bg-white border border-slate-200 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">Batal</button>
                    <button type="submit" className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">{editingNews ? 'Simpan Perubahan' : 'Terbitkan Berita'}</button>
                  </div>
               </form>
             )}

             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Daftar Berita</h3>
                {news.length > 0 ? news.map(item => (
                  <div key={item.id} className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row group">
                    <div className="w-full md:w-32 h-32 relative bg-slate-100 flex items-center justify-center text-slate-300">
                      {item.image ? (
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      )}
                      <div className="absolute top-2 left-2 bg-red-600 text-white text-[8px] font-black px-2 py-1 rounded-md uppercase tracking-widest">{item.category}</div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-black text-slate-800 leading-tight mb-1">{item.title}</h4>
                        <p className="text-[10px] text-slate-500 font-bold">{new Date(item.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                      <div className="flex gap-2 justify-end mt-2">
                        <button onClick={() => { setEditingNews(item); setNewsFormData({ title: item.title, category: item.category, date: item.date, image: item.image, content: item.content || '' }); setShowNewsForm(true); }} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                        <button onClick={() => { if (window.confirm('Hapus berita ini?')) onDeleteNews(item.id); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                      </div>
                    </div>
                  </div>
                )) : <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400">Belum ada berita</div>}
             </div>
          </div>
        )}

        {/* AGENDA TAB */}
        {activeTab === 'agenda' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
             <button onClick={() => { setEditingAgenda(null); setShowAgendaForm(!showAgendaForm); }} className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                Tambah Agenda Baru
             </button>

             {showAgendaForm && (
               <form onSubmit={handleSaveAgenda} className="bg-white p-8 rounded-[32px] border-2 border-slate-100 shadow-xl space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama / Topik Agenda</label>
                    <input type="text" required value={agendaFormData.event} onChange={e => setAgendaFormData({...agendaFormData, event: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal (DD)</label>
                      <input type="text" required placeholder="Contoh: 15" value={agendaFormData.day} onChange={e => setAgendaFormData({...agendaFormData, day: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bulan (MMM)</label>
                      <input type="text" required placeholder="Contoh: NOV" value={agendaFormData.month} onChange={e => setAgendaFormData({...agendaFormData, month: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Waktu (HH:MM / Keterangan)</label>
                    <input type="text" required placeholder="Contoh: 08:00 WIB" value={agendaFormData.time} onChange={e => setAgendaFormData({...agendaFormData, time: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Keterangan / Lokasi</label>
                    <textarea rows={3} value={agendaFormData.description} onChange={e => setAgendaFormData({...agendaFormData, description: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  
                  {/* Syllabus Section */}
                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div className="flex items-center justify-between">
                       <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Struktur Materi (Sertifikat)</h4>
                       <button 
                        type="button" 
                        onClick={() => setAgendaFormData(prev => ({ ...prev, syllabus: [...prev.syllabus, { topic: '', hours: 0 }] }))}
                        className="text-[9px] font-black text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-lg"
                       >
                         + Tambah Materi
                       </button>
                    </div>
                    
                    <div className="space-y-3">
                       {agendaFormData.syllabus.map((s, idx) => (
                         <div key={idx} className="flex gap-2 items-start">
                            <input 
                              type="text" 
                              placeholder="Topik/Materi" 
                              value={s.topic} 
                              onChange={e => {
                                const newSyllabus = [...agendaFormData.syllabus];
                                newSyllabus[idx].topic = e.target.value;
                                setAgendaFormData({ ...agendaFormData, syllabus: newSyllabus });
                              }}
                              className="flex-[3] bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold" 
                            />
                            <input 
                              type="number" 
                              placeholder="JP" 
                              value={s.hours} 
                              onChange={e => {
                                const newSyllabus = [...agendaFormData.syllabus];
                                newSyllabus[idx].hours = Number(e.target.value);
                                setAgendaFormData({ ...agendaFormData, syllabus: newSyllabus });
                              }}
                              className="flex-1 bg-slate-50 border-none p-3 rounded-xl text-[10px] font-bold text-center" 
                            />
                            <button 
                              type="button" 
                              onClick={() => setAgendaFormData(prev => ({ ...prev, syllabus: prev.syllabus.filter((_, i) => i !== idx) }))}
                              className="p-3 text-red-400 hover:text-red-600"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                         </div>
                       ))}
                       {agendaFormData.syllabus.length === 0 && (
                         <p className="text-center py-4 bg-slate-50 rounded-xl text-[9px] font-bold text-slate-400 uppercase tracking-widest italic border border-dashed border-slate-200">Belum ada materi ditambahkan</p>
                       )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setShowAgendaForm(false); setEditingAgenda(null); }} className="flex-1 bg-white border border-slate-200 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">Batal</button>
                    <button type="submit" className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">{editingAgenda ? 'Simpan Perubahan' : 'Terbitkan Agenda'}</button>
                  </div>
               </form>
             )}

             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Daftar Agenda</h3>
                {agenda.length > 0 ? agenda.map(item => (
                  <div key={item.id} className="bg-white rounded-[24px] border border-slate-100 shadow-sm p-4 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 rounded-2xl w-14 h-14 flex flex-col items-center justify-center shrink-0 border border-slate-100">
                         <span className="text-[10px] font-black tracking-widest text-red-600 uppercase">{item.month}</span>
                         <span className="text-xl font-black text-slate-900 leading-none">{item.day}</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800 leading-tight mb-1">{item.event}</h4>
                        <p className="text-[10px] text-slate-500 font-bold">{item.time} {item.description ? `• ${item.description}` : ''}</p>
                        {item.syllabus && item.syllabus.length > 0 && (
                          <div className="mt-2 flex gap-1 flex-wrap">
                             <span className="bg-indigo-50 text-indigo-600 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest border border-indigo-100">Syllabus Aktif</span>
                             <span className="bg-emerald-50 text-emerald-600 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest border border-emerald-100">{item.syllabus.reduce((acc, curr) => acc + curr.hours, 0)} JP</span>
                          </div>
                        )}
                        {item.participants && item.participants.length > 0 && (
                          <details className="mt-2 group/details">
                            <summary className="text-[10px] font-black cursor-pointer text-indigo-600 uppercase tracking-widest hover:text-indigo-800 list-none flex items-center gap-1">
                               Lihat Peserta Mendaftar ({item.participants.length})
                               <svg className="w-3 h-3 group-open/details:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </summary>
                            <div className="mt-2 space-y-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                               {item.participants.map(p => (
                                 <div key={p.memberId} className="flex items-center justify-between bg-white p-2 border border-slate-100 rounded-lg">
                                    <div>
                                      <p className="text-[10px] font-bold text-slate-800">{p.memberFullName}</p>
                                      <p className={`text-[8px] font-black tracking-widest uppercase ${p.status === 'PENDING' ? 'text-amber-500' : p.status === 'APPROVED' ? 'text-emerald-500' : 'text-red-500'}`}>{p.status}</p>
                                    </div>
                                    {p.status === 'PENDING' && (
                                       <div className="flex gap-1">
                                          <button onClick={() => onSaveAgenda({ ...item, participants: item.participants?.map(x => x.memberId === p.memberId ? { ...x, status: 'APPROVED' } : x) })} className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-md text-[8px] font-black uppercase shadow-sm">Setujui</button>
                                          <button onClick={() => onSaveAgenda({ ...item, participants: item.participants?.map(x => x.memberId === p.memberId ? { ...x, status: 'REJECTED' } : x) })} className="px-2 py-1 bg-red-50 text-red-600 rounded-md text-[8px] font-black uppercase shadow-sm">Tolak</button>
                                       </div>
                                    )}
                                 </div>
                               ))}
                            </div>
                          </details>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingAgenda(item); setAgendaFormData({ day: item.day, month: item.month, event: item.event, time: item.time, description: item.description || '', syllabus: item.syllabus || [] }); setShowAgendaForm(true); }} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                      <button onClick={() => { if (window.confirm('Hapus agenda ini?')) onDeleteAgenda(item.id); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                  </div>
                )) : <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400">Belum ada agenda</div>}
             </div>
          </div>
        )}
        {/* DOCUMENTS TAB */}
        {activeTab === 'docs' && (
          <div className="space-y-6">
             <button onClick={() => { setEditingDoc(null); setShowDocForm(!showDocForm); }} className="w-full bg-slate-100 text-[#1a2b4b] py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 active:scale-95 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                Upload / Tambah Dokumen
             </button>

             {showDocForm && (
               <form onSubmit={handleSaveDoc} className="bg-white p-8 rounded-[32px] border-2 border-slate-100 shadow-xl space-y-4 animate-in slide-in-from-top-4 duration-300">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Judul Dokumen</label>
                    <input type="text" required value={docFormData.title} onChange={e => setDocFormData({...docFormData, title: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kategori</label>
                      <input type="text" required placeholder="Contoh: Administrasi" value={docFormData.category} onChange={e => setDocFormData({...docFormData, category: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ukuran File</label>
                      <input type="text" placeholder="Contoh: 1.2 MB" value={docFormData.size} onChange={e => setDocFormData({...docFormData, size: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">URL File / Download Link</label>
                    <input type="text" required placeholder="https://..." value={docFormData.url} onChange={e => setDocFormData({...docFormData, url: e.target.value})} className="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-bold" />
                  </div>
                  <div className="space-y-2 pb-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Akses / Visibilitas</label>
                    <div className="flex gap-3 mt-1">
                       <button 
                        type="button" 
                        onClick={() => setDocFormData({...docFormData, visibility: 'public'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${docFormData.visibility === 'public' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}
                       >
                         🔓 Publik (Landing)
                       </button>
                       <button 
                        type="button" 
                        onClick={() => setDocFormData({...docFormData, visibility: 'member'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${docFormData.visibility === 'member' ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}
                       >
                         🔒 Member Only
                       </button>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setShowDocForm(false); setEditingDoc(null); }} className="flex-1 bg-white border border-slate-200 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">Batal</button>
                    <button type="submit" className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest">{editingDoc ? 'Simpan Perubahan' : 'Simpan Dokumen'}</button>
                  </div>
               </form>
             )}

             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Manajemen Dokumen</h3>
                {documents.length > 0 ? documents.map(doc => (
                  <div key={doc.id} className="bg-white rounded-[24px] border border-slate-100 shadow-sm p-4 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 rounded-2xl w-12 h-12 flex items-center justify-center text-slate-400 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-800 leading-tight mb-1 line-clamp-1">{doc.title}</h4>
                        <div className="flex items-center gap-2">
                           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{doc.category} • {doc.size}</p>
                           <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest ${doc.visibility === 'public' ? 'bg-indigo-50 text-indigo-600' : 'bg-red-50 text-red-600'}`}>
                             {doc.visibility === 'public' ? 'Publik' : 'Member'}
                           </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingDoc(doc); setDocFormData({ title: doc.title, category: doc.category, url: doc.url, size: doc.size, visibility: doc.visibility }); setShowDocForm(true); }} className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                      <button onClick={() => { if (window.confirm('Hapus dokumen ini?')) onDeleteDocument(doc.id); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                    </div>
                  </div>
                )) : <div className="text-center py-10 opacity-40 font-black uppercase text-[10px] tracking-widest text-slate-400">Belum ada dokumen diupload</div>}
             </div>
          </div>
        )}

        {/* MEDIA TAB */}
        {activeTab === 'media' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Pengaturan Media & Sosial</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">YouTube Video ID</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Cth: dQw4w9WgXcQ" 
                      value={socialMedia.youtubeVideoId} 
                      onChange={e => onUpdateSocialMedia({...socialMedia, youtubeVideoId: e.target.value})} 
                      className="flex-1 bg-slate-50 border-none px-6 py-4 rounded-2xl font-bold text-slate-800 focus:ring-4 focus:ring-red-100 outline-none transition-all" 
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 font-medium ml-1">Masukkan ID video (karakter setelah v= di URL YouTube)</p>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Instagram URL</label>
                  <input 
                    type="url" 
                    placeholder="https://instagram.com/akunanda" 
                    value={socialMedia.instagramUrl} 
                    onChange={e => onUpdateSocialMedia({...socialMedia, instagramUrl: e.target.value})} 
                    className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl font-bold text-slate-800 focus:ring-4 focus:ring-red-100 outline-none transition-all" 
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => {
                      if (onSaveSettings) {
                        onSaveSettings();
                        setToast({ message: 'Pengaturan Media berhasil disimpan!', type: 'success' });
                        setTimeout(() => setToast(null), 3000);
                      }
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all"
                  >
                    Simpan Pengaturan
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100">
               <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shrink-0 shadow-sm">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">Info</p>
                     <p className="text-[11px] text-emerald-700 font-medium leading-relaxed">Perubahan pada link media ini akan langsung berdampak pada tampilan video YouTube dan tombol Instagram di halaman depan (Landing Page).</p>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-10 left-6 right-6 p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 z-50 ${
          toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
        }`}>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            {toast.type === 'success' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
            )}
          </div>
          <p className="text-xs font-bold">{toast.message}</p>
        </div>
      )}
    </div>
  );
};
