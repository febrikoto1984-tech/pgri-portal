
import React, { useState, useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import { UserRole } from '../types';

interface SettingsProps {
  onBack: () => void;
  userRole?: UserRole;
}

export const Settings: React.FC<SettingsProps> = ({ onBack, userRole }) => {
  const [driveToken, setDriveToken] = useState<string | null>(localStorage.getItem('gdrive_token'));
  const [customClientId, setCustomClientId] = useState<string>(localStorage.getItem('custom_google_client_id') || '');
  const [cloudStatus, setCloudStatus] = useState<{ 
    googleConfigured: boolean; 
    serviceAccountEmail?: string;
    folderId?: string;
    folderStatus?: string;
    subfolderStatus?: string;
  }>({ 
    googleConfigured: false 
  });

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setCloudStatus(data))
      .catch(() => setCloudStatus({ googleConfigured: false }));
  }, []);
  
  const login = useGoogleLogin({
    onSuccess: tokenResponse => {
      localStorage.setItem('gdrive_token', tokenResponse.access_token);
      setDriveToken(tokenResponse.access_token);
      alert('Aplikasi berhasil ditautkan ke Google Drive! Anda sekarang dapat menyimpan laporan langsung ke Cloud.');
    },
    onError: error => {
      console.error(error);
      alert('Gagal menautkan ke Google Drive. Pastikan Anda telah mengatur VITE_GOOGLE_CLIENT_ID di pengaturan Environment variables (App Secrets) atau masukkan di bawah secara manual.');
    },
    scope: 'https://www.googleapis.com/auth/drive.file',
  });

  const handleDisconnectDrive = () => {
    localStorage.removeItem('gdrive_token');
    setDriveToken(null);
  };

  const handleSaveClientId = () => {
    if (customClientId.trim()) {
      localStorage.setItem('custom_google_client_id', customClientId.trim());
      alert('Berhasil menyimpan konfigurasi Client ID! Aplikasi akan dimuat ulang untuk menerapkan perubahan.');
      window.location.reload();
    } else {
      localStorage.removeItem('custom_google_client_id');
      alert('Konfigurasi Client ID dihapus. Aplikasi akan menggunakan bawaan sistem. Aplikasi akan dimuat ulang.');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 pb-12">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 bg-white border border-slate-100 rounded-xl text-slate-400 hover:bg-slate-50 transition-all active:scale-90 shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-2xl font-extrabold text-[#1a2b4b]">Pengaturan</h2>
      </div>

      <div className="space-y-4">
        {/* Cloud Integration Section */}
        <section className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Integrasi Penyimpanan Cloud</h3>
          <div className="space-y-4">
            <div className="flex flex-col gap-4">
              <div className="text-sm font-bold text-slate-900 mb-1">
                Autentikasi Google Drive
              </div>
              <p className="text-[10px] text-slate-500 mb-2 leading-relaxed">
                Tautkan akun Google Anda untuk memungkinkan penyimpanan laporan Excel secara otomatis langsung ke folder Google Drive Anda. Laporan akan ditempatkan pada folder utama Drive Anda. <br/>
                <span className="text-indigo-500 font-bold italic">Catatan: Fitur ini memerlukan Google Client ID yang valid. Jika terjadi error, silakan set pada Konfigurasi Developer di bawah.</span>
              </p>
              
              {driveToken ? (
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-500" viewBox="0 0 48 48"><path fill="#FFC107" d="M17 6h14l11 19-7 12H21l-7-12z"/><path fill="#1976D2" d="M10 25l7-12h14l-7 12z"/><path fill="#4CAF50" d="M24 25h14l-7 12H17z"/></svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-emerald-800 uppercase tracking-wide">Terhubung ke Drive</h4>
                      <p className="text-[9px] font-bold text-emerald-600/70">Akses sinkronisasi aktif</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleDisconnectDrive}
                    className="p-2 border border-red-200 bg-red-50 text-red-600 rounded-xl text-[10px] font-black uppercase hover:bg-red-100 active:scale-95 transition-all"
                  >
                    Putuskan
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => login()}
                  className="w-full py-4 bg-white border border-slate-200 rounded-2xl font-black text-xs uppercase tracking-wider text-slate-700 shadow-sm hover:border-slate-300 hover:shadow-md active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48"><path fill="#FFC107" d="M17 6h14l11 19-7 12H21l-7-12z"/><path fill="#1976D2" d="M10 25l7-12h14l-7 12z"/><path fill="#4CAF50" d="M24 25h14l-7 12H17z"/></svg>
                  Tautkan Google Drive
                </button>
              )}
            </div>

            {/* Developer Config (Admin / Treasurer only) */}
            {(userRole === 'admin' || userRole === 'treasurer') && (
              <div className="mt-6 pt-6 border-t border-slate-100 space-y-6">
                 <div>
                   <div className="text-sm font-bold text-slate-900 mb-1">
                     Konfigurasi Penyimpanan Foto (Server)
                   </div>
                   <p className="text-[10px] text-slate-500 leading-relaxed mb-3">
                     Salin email di bawah dan <strong>Bagikan (Share)</strong> folder Drive "Foto" Anda kepada email ini sebagai <strong>Editor</strong>.
                   </p>
                   {cloudStatus.serviceAccountEmail && (
                     <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between group mb-4">
                       <code className="text-[10px] font-mono text-indigo-600 break-all select-all pr-2">
                         {cloudStatus.serviceAccountEmail}
                       </code>
                       <button 
                         onClick={() => {
                           navigator.clipboard.writeText(cloudStatus.serviceAccountEmail!);
                           alert('Email Akun Layanan disalin!');
                         }}
                         className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all shrink-0"
                         title="Salin Email"
                       >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                       </button>
                     </div>
                   )}

                   <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                     <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                       <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Folder ID Utama</p>
                       <p className="text-[10px] font-bold text-slate-700 truncate">{cloudStatus.folderId || '-'}</p>
                     </div>
                     <div className={`p-3 border rounded-xl ${cloudStatus.folderStatus?.includes('Berhasil') ? 'bg-emerald-50 border-emerald-100' : 'bg-orange-50 border-orange-100'}`}>
                       <p className={`text-[9px] font-black uppercase mb-1 ${cloudStatus.folderStatus?.includes('Berhasil') ? 'text-emerald-500' : 'text-orange-500'}`}>Status Akses Utama</p>
                       <p className={`text-[10px] font-bold truncate ${cloudStatus.folderStatus?.includes('Berhasil') ? 'text-emerald-700' : 'text-orange-700'}`}>{cloudStatus.folderStatus || 'Mengecek...'}</p>
                     </div>
                     <div className={`p-3 border rounded-xl ${cloudStatus.subfolderStatus?.includes('Sudah Ada') ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-100'}`}>
                       <p className={`text-[9px] font-black uppercase mb-1 ${cloudStatus.subfolderStatus?.includes('Sudah Ada') ? 'text-indigo-500' : 'text-slate-500'}`}>Folder Foto Anggota</p>
                       <p className={`text-[10px] font-bold truncate ${cloudStatus.subfolderStatus?.includes('Sudah Ada') ? 'text-indigo-700' : 'text-slate-700'}`}>{cloudStatus.subfolderStatus || '-'}</p>
                     </div>
                   </div>
                 </div>

                 <div className="pt-2">
                   <p className="text-xs font-bold text-slate-900 mb-1">
                     Konfigurasi Manual (Google Client ID)
                   </p>
                   <p className="text-[10px] text-slate-500 leading-relaxed mb-3">
                     Digunakan untuk sinkronisasi laporan Excel langsung dari browser Anda.
                   </p>
                   <div className="flex gap-2 items-center">
                     <input 
                       type="text" 
                       value={customClientId}
                       onChange={(e) => setCustomClientId(e.target.value)}
                       placeholder="Masukkan Google Client ID" 
                       className="flex-1 bg-slate-50 px-4 py-3 border border-slate-100 rounded-xl text-[10px] outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium"
                     />
                     <button 
                       onClick={handleSaveClientId}
                       className="px-5 py-3 bg-slate-900 text-white font-black text-[10px] uppercase rounded-xl hover:bg-slate-800 transition-all shadow-md active:scale-95"
                     >
                       Simpan
                     </button>
                   </div>
                 </div>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Aplikasi</h3>
          <div className="space-y-6">
            <SettingItem 
              label="Bahasa" 
              value="Bahasa Indonesia" 
              icon={<div className="text-xl">🇮🇩</div>}
            />
            <SettingToggle 
              label="Notifikasi Push" 
              description="Dapatkan info berita & agenda terbaru"
              enabled={true}
            />
            <SettingToggle 
              label="Mode Hemat Data" 
              description="Kompres gambar untuk loading lebih cepat"
              enabled={false}
            />
          </div>
        </section>

        <section className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Akun & Keamanan</h3>
          <div className="space-y-6">
            <button className="w-full flex items-center justify-between group">
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Ubah Kata Sandi</p>
                  <p className="text-[10px] text-slate-400 font-medium">Terakhir diubah 3 bulan lalu</p>
                </div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        <section className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Informasi</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-slate-900">Versi Aplikasi</span>
              <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">v2.4.0-pro</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
              Aplikasi ini dikembangkan untuk mempermudah administrasi anggota PGRI Cabang Lubuk Sikaping.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

const SettingItem: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex items-center justify-between cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <p className="text-sm font-bold text-slate-900">{label}</p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-slate-400">{value}</span>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
);

const SettingToggle: React.FC<{ label: string; description: string; enabled: boolean }> = ({ label, description, enabled }) => (
  <div className="flex items-center justify-between">
    <div className="flex-1 pr-4">
      <p className="text-sm font-bold text-slate-900">{label}</p>
      <p className="text-[10px] text-slate-400 font-medium leading-tight">{description}</p>
    </div>
    <div className={`w-12 h-6 rounded-full p-1 transition-colors ${enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </div>
  </div>
);
