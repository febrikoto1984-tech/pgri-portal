
import React from 'react';
import { AppNotification } from '../types';

interface NotificationTrayProps {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

export const NotificationTray: React.FC<NotificationTrayProps> = ({ 
  notifications, 
  onClose, 
  onMarkAsRead, 
  onClearAll 
}) => {
  return (
    <div className="fixed inset-0 z-[100] no-print">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="absolute top-20 right-6 left-6 md:left-auto md:w-96 bg-white rounded-[32px] shadow-2xl animate-in slide-in-from-top-4 duration-300 overflow-hidden flex flex-col max-h-[70vh]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-none">Notifikasi</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Informasi Terbaru</p>
          </div>
          <button onClick={onClearAll} className="text-[9px] font-black text-red-600 uppercase tracking-widest hover:underline">Hapus Semua</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <div 
                key={notif.id} 
                onClick={() => onMarkAsRead(notif.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  notif.isRead ? 'bg-white border-slate-100' : 'bg-red-50/30 border-red-100 ring-2 ring-red-50/50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`text-xs font-black uppercase tracking-tight ${notif.isRead ? 'text-slate-700' : 'text-slate-900'}`}>
                    {notif.title}
                  </h4>
                  {!notif.isRead && <span className="w-2 h-2 bg-red-600 rounded-full"></span>}
                </div>
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-2">
                  {notif.message}
                </p>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                  {notif.time}
                </span>
              </div>
            ))
          ) : (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Tidak ada notifikasi</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={onClose} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">Tutup</button>
        </div>
      </div>
    </div>
  );
};
