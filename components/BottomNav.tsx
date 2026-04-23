
import React from 'react';
import { ViewState, UserRole } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  className?: string;
  userRole?: UserRole;
  pendingCount?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView, className, userRole, pendingCount = 0 }) => {
  const isAdminOrTreasurer = userRole === 'admin' || userRole === 'treasurer';

  return (
    <div className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 ${className}`}>
      {/* Central Floating Button Glow Effect */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-20 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>
      
      {/* Central Floating Button */}
      <button 
        onClick={() => setView('dashboard')}
        className={`absolute -top-11 left-1/2 -translate-x-1/2 w-16 h-16 rounded-[22px] shadow-2xl z-20 flex items-center justify-center p-2.5 border-[4px] border-white transition-all duration-300 active:scale-90 ${
          currentView === 'dashboard' ? 'bg-red-600 scale-105' : 'bg-slate-900 hover:bg-slate-800'
        }`}
      >
        <img 
          src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" 
          alt="PGRI Logo" 
          className="w-full h-full object-contain transition-all brightness-0 invert" 
        />
      </button>

      <nav className="bg-white/90 backdrop-blur-xl h-20 py-3 flex items-center justify-around px-4 border-t border-slate-100 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
        {isAdminOrTreasurer ? (
          <NavItem 
            active={currentView === 'management'} 
            onClick={() => setView('management')}
            badge={pendingCount > 0 ? pendingCount : undefined}
            icon={(
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )} 
            label="Kelola" 
          />
        ) : (
          <NavItem 
            active={currentView === 'dashboard'} 
            onClick={() => setView('dashboard')}
            icon={(
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            )} 
            label="Beranda" 
          />
        )}
        
        <NavItem 
          active={currentView === 'registration'} 
          onClick={() => setView('registration')}
          icon={(
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v3m0 0v3m0-3h3m-3 0h-3m-9-4h18c1.104 0 2 .896 2 2v10c0 1.104-.896 2-2 2H3c-1.104 0-2-.896-2-2V9c0-1.104.896-2 2-2z" />
            </svg>
          )} 
          label={isAdminOrTreasurer ? "Daftar" : "Update Data"} 
        />

        {/* Spacer for center button */}
        <div className="w-16"></div>

        {isAdminOrTreasurer ? (
          <>
            <NavItem 
              active={currentView === 'list'} 
              onClick={() => setView('list')}
              icon={(
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )} 
              label="Anggota" 
            />
            <NavItem 
              active={currentView === 'reports'} 
              onClick={() => setView('reports')}
              icon={(
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )} 
              label="Laporan" 
            />
          </>
        ) : (
          <>
            <NavItem 
              active={currentView === 'card'} 
              onClick={() => setView('card')}
              icon={(
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              )} 
              label="Kartu Ku" 
            />
            <NavItem 
              active={currentView === 'certificates'} 
              onClick={() => setView('certificates')}
              icon={(
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              )} 
              label="Sertifikat" 
            />
          </>
        )}
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ label: string; active: boolean; onClick: () => void; icon: React.ReactNode; badge?: number }> = ({ label, active, onClick, icon, badge }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1.5 transition-all duration-300 w-16 relative ${
      active ? 'text-red-600 scale-110' : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    {badge !== undefined && (
      <span className="absolute -top-1 right-2 bg-red-600 text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
        {badge}
      </span>
    )}
    <div className={`transition-all duration-300 ${active ? 'animate-bounce-short' : ''}`}>
      {icon}
    </div>
    <span className={`text-[9px] font-black uppercase tracking-wider transition-all duration-300 ${active ? 'opacity-100' : 'opacity-60'}`}>
      {label}
    </span>
  </button>
);
