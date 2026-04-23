
import React from 'react';
import { ViewState, UserRole } from '../types';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onLogout: () => void;
  userRole?: UserRole;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ 
  isOpen, 
  onClose, 
  currentView, 
  setView,
  onLogout,
  userRole
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Beranda', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'registration', label: 'Pendaftaran Anggota', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
    { id: 'list', label: 'Data & Cetak Kartu', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { id: 'reports', label: 'Laporan Statistik', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  ];

  if (userRole === 'admin' || userRole === 'treasurer') {
    menuItems.push({ 
      id: 'management', 
      label: userRole === 'admin' ? 'Pusat Kelola (Admin)' : 'Pusat Kelola (Bendahara)', 
      icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4' 
    });
  }

  menuItems.push({ id: 'settings', label: 'Pengaturan Akun', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z' });

  return (
    <>
      {/* Overlay with Fade Effect */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] transition-all duration-500 ease-in-out ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar Drawer with Slide Effect */}
      <div 
        className={`fixed top-0 left-0 h-full w-[310px] bg-white z-[70] shadow-[10px_0_50px_-10px_rgba(0,0,0,0.3)] transition-all duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header Section */}
          <div className="p-10 bg-slate-900 text-white relative overflow-hidden shrink-0">
            <div className={`relative z-10 transition-all duration-700 delay-150 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center p-2.5 mb-6 shadow-2xl rotate-3 hover:rotate-0 transition-transform">
                <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-2xl font-black leading-tight tracking-tighter">PGRI LBS</h3>
              <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.3em] mt-1">
                {userRole === 'admin' ? 'Administrator' : userRole === 'treasurer' ? 'Bendahara Cabang' : 'Portal Digital'}
              </p>
            </div>
            
            {/* Background Decoration */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-600/10 rounded-full blur-3xl"></div>
          </div>

          {/* Nav Links Section */}
          <nav className="flex-1 py-8 overflow-y-auto no-scrollbar px-4">
            <div className={`px-4 mb-6 transition-all duration-500 delay-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Sistem Utama</p>
            </div>
            
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id as ViewState);
                    onClose();
                  }}
                  style={{ 
                    transitionDelay: `${100 + (index * 40)}ms`,
                  }}
                  className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all font-bold text-[14px] group relative ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  } ${
                    currentView === item.id 
                      ? 'bg-red-50 text-red-600 shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className={`shrink-0 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 ${
                    currentView === item.id ? 'text-red-600' : 'text-slate-400 group-hover:text-red-500'
                  }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={item.icon} />
                    </svg>
                  </div>
                  <span className={`tracking-tight truncate ${currentView === item.id ? 'font-black' : 'font-bold'}`}>
                    {item.label}
                  </span>
                  
                  {currentView === item.id && (
                    <div className="absolute right-4 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_8px_rgba(220,38,38,0.5)]"></div>
                  )}
                </button>
              ))}
            </div>
          </nav>

          {/* Footer Section */}
          <div className={`p-8 border-t border-slate-100 bg-slate-50/50 transition-all duration-700 delay-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}>
            <button 
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95 group border border-slate-200 hover:border-red-600"
            >
              <div className="shrink-0 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </div>
              Keluar Sesi
            </button>
            <div className="mt-8 text-center space-y-1">
              <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.5em]">Pasaman Digital Portal</p>
              <p className="text-[7px] font-bold text-slate-300">V.2.5 • STABLE BUILD</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
