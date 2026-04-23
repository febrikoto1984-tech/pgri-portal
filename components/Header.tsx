
import React from 'react';

interface HeaderProps {
  className?: string;
  onLogout?: () => void;
  onSettings?: () => void;
  onMenuClick?: () => void;
  onNotificationsClick?: () => void;
  hasUnreadNotifications?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  className, 
  onLogout, 
  onSettings, 
  onMenuClick,
  onNotificationsClick,
  hasUnreadNotifications
}) => {
  return (
    <header className={`px-5 py-5 flex items-center justify-between sticky top-0 glass-header z-40 border-b border-slate-100/50 ${className}`}>
      <div className="flex items-center gap-4">
        {/* Hamburger Menu Button with Red accent */}
        <button 
          onClick={onMenuClick}
          className="p-2.5 -ml-2 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all md:hidden border border-transparent active:border-red-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-white rounded-[14px] shadow-sm border border-slate-200 flex items-center justify-center p-1.5 overflow-hidden hover:rotate-6 transition-transform">
            <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" alt="PGRI Logo" className="w-full h-full object-contain" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-black text-slate-900 leading-none uppercase tracking-tight">PGRI PASAMAN</h1>
            <p className="text-[10px] font-bold text-red-600 tracking-widest mt-0.5">Lubuk Sikaping</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onSettings}
          className="p-2.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-2xl transition-all border border-transparent"
          title="Pengaturan"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>

        <button 
          onClick={onNotificationsClick}
          className="relative p-2.5 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all"
          title="Notifikasi"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
           </svg>
           {hasUnreadNotifications && (
             <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white animate-pulse"></span>
           )}
        </button>

         <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block"></div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-95"
          title="Logout"
        >
           <span className="hidden md:inline">Keluar</span>
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
           </svg>
        </button>
      </div>
    </header>
  );
};
