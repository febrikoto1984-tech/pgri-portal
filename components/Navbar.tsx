
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, className }) => {
  return (
    <nav className={`bg-white border-b sticky top-0 z-50 ${className}`}>
      <div className="container mx-auto px-4 max-w-7xl h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setView('dashboard')}
        >
          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">
            P
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">PGRI</h1>
            <p className="text-xs text-slate-500 font-medium tracking-wider uppercase">Lubuk Sikaping</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1">
          <NavLink 
            active={currentView === 'dashboard'} 
            onClick={() => setView('dashboard')}
            label="Beranda" 
          />
          <NavLink 
            active={currentView === 'registration'} 
            onClick={() => setView('registration')}
            label="Pendaftaran" 
          />
          <NavLink 
            active={currentView === 'list'} 
            onClick={() => setView('list')}
            label="Data Anggota" 
          />
        </div>

        <div className="md:hidden">
            {/* Mobile simplified menu could go here */}
            <button 
              className="p-2 text-slate-600"
              onClick={() => setView('list')}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </button>
        </div>
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
      active 
        ? 'text-red-600 bg-red-50' 
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`}
  >
    {label}
  </button>
);
