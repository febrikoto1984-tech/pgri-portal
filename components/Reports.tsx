
import React from 'react';
import { Member, SchoolLevel, Transaction, TransactionType, TransactionCategory } from '../types';
import * as XLSX from 'xlsx';
import { 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Cell, 
  Tooltip, 
  PieChart, 
  Pie, 
  Legend, 
  CartesianGrid,
  ComposedChart,
  Line,
  BarChart
} from 'recharts';

interface ReportsProps {
  members: Member[];
  transactions: Transaction[];
}

export const Reports: React.FC<ReportsProps> = ({ members, transactions }) => {
  const counts = {
    [SchoolLevel.SLB]: members.filter(m => m.level === SchoolLevel.SLB).length,
    [SchoolLevel.TK]: members.filter(m => m.level === SchoolLevel.TK).length,
    [SchoolLevel.SD]: members.filter(m => m.level === SchoolLevel.SD).length,
    [SchoolLevel.SLTP]: members.filter(m => m.level === SchoolLevel.SLTP).length,
    [SchoolLevel.SLTA]: members.filter(m => m.level === SchoolLevel.SLTA).length,
  };

  const memberData = [
    { name: 'SLB', value: counts[SchoolLevel.SLB], color: '#a855f7' },
    { name: 'TK', value: counts[SchoolLevel.TK], color: '#db2777' },
    { name: 'SD', value: counts[SchoolLevel.SD], color: '#ef4444' },
    { name: 'SLTP', value: counts[SchoolLevel.SLTP], color: '#f97316' },
    { name: 'SLTA', value: counts[SchoolLevel.SLTA], color: '#3b82f6' },
  ];

  // Financial Stats
  const incomeTotal = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, curr) => acc + curr.amount, 0);
  const expenseTotal = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Income by Category Breakdown
  const incomeCategoryData = Object.values(TransactionCategory).map(cat => {
    const amount = transactions
      .filter(t => t.type === TransactionType.INCOME && t.category === cat)
      .reduce((acc, curr) => acc + curr.amount, 0);
    return { name: cat.replace('_', ' '), value: amount };
  }).filter(item => item.value > 0);

  // Expense by Category Breakdown
  const expenseCategoryData = Object.values(TransactionCategory).map(cat => {
    const amount = transactions
      .filter(t => t.type === TransactionType.EXPENSE && t.category === cat)
      .reduce((acc, curr) => acc + curr.amount, 0);
    return { name: cat.replace('_', ' '), value: amount };
  }).filter(item => item.value > 0);

  const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
  const INCOME_COLORS = ['#10b981', '#34d399', '#059669', '#6ee7b7', '#064e3b'];
  const EXPENSE_COLORS = ['#f43f5e', '#fb7185', '#e11d48', '#fda4af', '#9f1239'];

  // Monthly Trend (Last 6 Months)
  const getMonthlyTrend = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const now = new Date();
    const trendData = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = months[d.getMonth()];
      const year = d.getFullYear();
      
      const monthlyIncome = transactions
        .filter(t => {
          const td = new Date(t.date);
          return td.getMonth() === d.getMonth() && td.getFullYear() === year && t.type === TransactionType.INCOME;
        })
        .reduce((acc, curr) => acc + curr.amount, 0);

      const monthlyExpense = transactions
        .filter(t => {
          const td = new Date(t.date);
          return td.getMonth() === d.getMonth() && td.getFullYear() === year && t.type === TransactionType.EXPENSE;
        })
        .reduce((acc, curr) => acc + curr.amount, 0);

      trendData.push({
        name: monthLabel,
        income: monthlyIncome,
        expense: monthlyExpense,
        net: monthlyIncome - monthlyExpense
      });
    }
    return trendData;
  };

  const trendData = getMonthlyTrend();

  // Performance Metrics
  const avgMonthlyIncome = trendData.reduce((acc, curr) => acc + curr.income, 0) / 6;
  const maxExpense = Math.max(...transactions.filter(t => t.type === TransactionType.EXPENSE).map(t => t.amount), 0);
  const paidMembersCount = new Set(transactions.filter(t => t.memberId).map(t => t.memberId)).size;
  const complianceRate = members.length > 0 ? Math.round((paidMembersCount / members.length) * 100) : 0;

  // Group Members by School  
  const membersBySchool = members.reduce((acc: Record<string, typeof members>, curr) => {
    const school = curr.schoolName || 'Lainnya';
    if (!acc[school]) acc[school] = [];
    acc[school].push(curr);
    return acc;
  }, {});

  const schoolStats = Object.entries(membersBySchool)
    .map(([schoolName, schoolMembers]) => ({
      name: schoolName,
      count: (schoolMembers as typeof members).length
    }))
    .sort((a, b) => b.count - a.count);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const generateExcelBlob = () => {
    const memberRows = members.map(m => ({
      'ID Anggota': m.id,
      'Nama Lengkap': m.fullName,
      'NIP': m.nip || '-',
      'NUPTK': m.nuptk || '-',
      'Unit Kerja': m.schoolName,
      'Jenjang': m.level,
      'Mata Pelajaran': m.subject,
      'No. HP': m.phoneNumber,
      'Status': m.status,
      'Tanggal Daftar': new Date(m.registrationDate).toLocaleDateString('id-ID')
    }));

    const financeRows = transactions.map(t => ({
      'ID Transaksi': t.id,
      'Tanggal': new Date(t.date).toLocaleDateString('id-ID'),
      'Tipe': t.type === TransactionType.INCOME ? 'Pemasukan' : 'Pengeluaran',
      'Kategori': t.category.replace('_', ' '),
      'Nominal (Rp)': t.amount,
      'Anggota Terkait': t.memberName || '-',
      'Keterangan': t.description
    }));

    const summaryRows = [
      { 'Keterangan': 'Total Pemasukan', 'Nilai': incomeTotal },
      { 'Keterangan': 'Total Pengeluaran', 'Nilai': expenseTotal },
      { 'Keterangan': 'Saldo Akhir Kas', 'Nilai': incomeTotal - expenseTotal },
      { 'Keterangan': 'Jumlah Anggota', 'Nilai': members.length },
      { 'Keterangan': 'Partisipasi Iuran', 'Nilai': complianceRate + '%' }
    ];

    const schoolRecapRows = schoolStats.map(stat => ({
      'Unit Kerja/Sekolah': stat.name,
      'Jumlah Anggota': stat.count,
      'Daftar Nama': (membersBySchool[stat.name] as typeof members).map(m => m.fullName).join(', ')
    }));

    const wb = XLSX.utils.book_new();
    const wsMembers = XLSX.utils.json_to_sheet(memberRows);
    const wsFinance = XLSX.utils.json_to_sheet(financeRows);
    const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
    const wsSchoolRecap = XLSX.utils.json_to_sheet(schoolRecapRows);

    const setWidths = (ws: XLSX.WorkSheet, cols: number[]) => {
      ws['!cols'] = cols.map(w => ({ wch: w }));
    };
    setWidths(wsMembers, [15, 30, 20, 20, 30, 15, 20, 15, 10, 15]);
    setWidths(wsFinance, [15, 15, 15, 20, 15, 30, 40]);
    setWidths(wsSummary, [30, 20]);
    setWidths(wsSchoolRecap, [40, 15, 100]);

    XLSX.utils.book_append_sheet(wb, wsSummary, "Ringkasan Mutasi Kas");
    XLSX.utils.book_append_sheet(wb, wsSchoolRecap, "Rekap Per Sekolah");
    XLSX.utils.book_append_sheet(wb, wsFinance, "Data Keuangan");
    XLSX.utils.book_append_sheet(wb, wsMembers, "Data Anggota");

    return wb;
  };

  const exportToExcel = () => {
    const wb = generateExcelBlob();
    const dateStr = new Date().toLocaleDateString('id-ID').replace(/\//g, '_');
    XLSX.writeFile(wb, `Laporan_PGRI_LBS_${dateStr}.xlsx`);
  };

  const handleSaveToDrive = async () => {
    const token = localStorage.getItem('gdrive_token');
    
    if (!token) {
      alert('Akses Google Drive belum ditautkan. Silakan ke menu Pengaturan -> Integrasi Cloud untuk menautkan akun Google Anda.');
      return;
    }

    try {
      const wb = generateExcelBlob();
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      
      const dateStr = new Date().toLocaleDateString('id-ID').replace(/\//g, '_');
      const filename = `Laporan_PGRI_LBS_${dateStr}.xlsx`;
      
      const metadata = {
        name: filename,
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      };
      
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', blob);

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: form
      });

      if (res.ok) {
        alert(`✅ Berhasil! Laporan ${filename} telah disimpan ke akun Google Drive Anda.`);
      } else {
        const err = await res.json();
        if (err.error && err.error.status === 'UNAUTHENTICATED') {
           localStorage.removeItem('gdrive_token');
           alert('Sesi Google Drive telah kedaluwarsa. Silakan tautkan ulang di menu Pengaturan.');
        } else {
           throw new Error(err.error?.message || 'Gagal menyimpan ke Drive');
        }
      }
    } catch (e: any) {
      console.error(e);
      alert('Terjadi kesalahan saat mengunggah ke Google Drive: ' + e.message);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="px-1 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#1a2b4b]">Laporan Statistik</h2>
          <p className="text-slate-400 text-xs font-medium">Data Keuangan & Keanggotaan Terpadu</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-2xl md:w-auto">
          <button 
            onClick={exportToExcel}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white shadow-sm font-black text-[10px] text-emerald-600 uppercase tracking-widest hover:bg-emerald-50 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            Excel
          </button>
          <button 
            onClick={handleSaveToDrive}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-slate-500 font-black text-[10px] uppercase tracking-widest hover:text-slate-800 active:scale-95 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 48 48"><path fill="#FFC107" d="M17 6h14l11 19-7 12H21l-7-12z"/><path fill="#1976D2" d="M10 25l7-12h14l-7 12z"/><path fill="#4CAF50" d="M24 25h14l-7 12H17z"/></svg>
            Save to Drive
          </button>
        </div>
      </div>
      
      {/* Financial Summary Card */}
      <div className="bg-slate-900 p-6 rounded-[32px] text-white shadow-xl relative overflow-hidden group">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-red-600/10 rounded-full blur-3xl group-hover:bg-red-600/20 transition-all"></div>
        
        <div className="flex justify-between items-start mb-6 relative z-10">
           <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saldo Kas PGRI</p>
              <h3 className="text-3xl font-black mt-1">{formatCurrency(incomeTotal - expenseTotal)}</h3>
           </div>
           <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8 relative z-10">
          <div className="bg-white/5 p-4 rounded-2xl">
            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Pemasukan</p>
            <p className="text-sm font-black text-emerald-400">{formatCurrency(incomeTotal)}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl">
            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Pengeluaran</p>
            <p className="text-sm font-black text-red-400">{formatCurrency(expenseTotal)}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center relative z-10">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{complianceRate}% Partisipasi Anggota</p>
           </div>
           <p className="text-[9px] font-black text-slate-500 uppercase">Update: {new Date().toLocaleDateString('id-ID')}</p>
        </div>
      </div>

      {/* Analysis Trend Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Analisis Alur Kas (6 Bulan)</h3>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[8px] font-bold text-slate-400">
              <span className="w-2 h-2 bg-[#10b981] rounded-full"></span> Masuk
            </span>
            <span className="flex items-center gap-1 text-[8px] font-bold text-slate-400">
              <span className="w-2 h-2 bg-[#f43f5e] rounded-full"></span> Keluar
            </span>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 9, fontWeight: 800, fill: '#94a3b8'}} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 9, fontWeight: 700, fill: '#94a3b8'}}
                tickFormatter={(val) => `${val / 1000}k`}
              />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                formatter={(value: number) => [formatCurrency(value), '']}
              />
              <Bar name="Pemasukan" dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={14} />
              <Bar name="Pengeluaran" dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={14} />
              <Line 
                name="Net Bulanan" 
                type="monotone" 
                dataKey="net" 
                stroke="#6366f1" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} 
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* School Member Breakdown UI */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-[#1a2b4b]">Distribusi Anggota Per Sekolah</h3>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">{members.length} Total</span>
        </div>
        
        {schoolStats.length > 0 ? (
          <div className="space-y-3 mt-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {schoolStats.map((stat, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-700">{stat.name}</p>
                    <p className="text-[9px] text-slate-400 group-hover:text-indigo-500 transition-colors">Lihat detail di Excel</p>
                  </div>
                </div>
                <div className="flex items-end flex-col">
                   <p className="text-sm font-black text-[#1a2b4b]">{stat.count}</p>
                   <p className="text-[8px] font-bold text-slate-400 uppercase">Anggota</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Belum ada data anggota
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Income Distribution by Category */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-emerald-600">Distribusi Pemasukan per Kategori</h3>
        {incomeCategoryData.length > 0 ? (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={incomeCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {incomeCategoryData.map((entry, index) => (
                    <Cell key={`cell-income-${index}`} fill={INCOME_COLORS[index % INCOME_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Belum ada data pemasukan
          </div>
        )}
      </div>

      {/* Expense Distribution by Category */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-red-600">Distribusi Pengeluaran per Kategori</h3>
        {expenseCategoryData.length > 0 ? (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseCategoryData.map((entry, index) => (
                    <Cell key={`cell-expense-${index}`} fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            Belum ada data pengeluaran
          </div>
        )}
      </div>

      </div> {/* Close grid */}

      {/* Performance Highlights Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-5 rounded-[32px] border border-slate-50 shadow-sm">
          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Rerata Pemasukan</p>
          <p className="text-sm font-black text-slate-800">{formatCurrency(avgMonthlyIncome)}</p>
          <p className="text-[8px] font-bold text-emerald-500 mt-1">/ bulan</p>
        </div>
        <div className="bg-white p-5 rounded-[32px] border border-slate-50 shadow-sm">
          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Pengeluaran Terbesar</p>
          <p className="text-sm font-black text-slate-800">{formatCurrency(maxExpense)}</p>
          <p className="text-[8px] font-bold text-red-500 mt-1">Single Transaksi</p>
        </div>
      </div>

      {/* Membership Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 space-y-6">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Distribusi Anggota per Jenjang</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={memberData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 800, fill: '#64748b'}} />
              <YAxis hide />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                {memberData.map((entry, index) => (
                  <Cell key={`cell-member-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100 overflow-hidden relative group">
        <div className="relative z-10">
          <h4 className="text-lg font-black mb-1">Total Anggota Terdaftar</h4>
          <p className="text-4xl font-black">{members.length}</p>
          <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mt-4">Kecamatan Lubuk Sikaping</p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-20 transform rotate-12 scale-150 group-hover:rotate-45 transition-transform duration-1000">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
           </svg>
        </div>
      </div>
    </div>
  );
};
