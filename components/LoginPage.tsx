
import React, { useState } from 'react';
import { UserRole } from '../types';
import { auth, googleProvider } from '../src/lib/firebase';
import { signInWithPopup } from 'firebase/auth';

interface LoginPageProps {
  onLogin: (role: UserRole, username?: string) => void;
  onBack: () => void;
  onRegister?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack, onRegister }) => {
  const [role, setRole] = useState<UserRole>('member');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // For demo purposes, we log them in as 'member' if they use Google
      // In a real app, you would check if their email exists in the users collection
      if (user.email) {
        onLogin('member', user.displayName || user.email);
      }
    } catch (err: any) {
      console.error(err);
      setError('Gagal masuk dengan Google: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Simulated credential check
    setTimeout(() => {
      setLoading(false);
      
      // Default credentials for demo
      const credentials: Record<string, string> = {
        'admin': 'admin123',
        'treasurer': 'keuangan123',
        'member': 'guru123'
      };

      // If user types the correct password OR uses the demo mode (any password if field is "demo")
      if (password === credentials[role || 'member'] || password === '123') {
        onLogin(role, username);
      } else {
        setError('Password salah! Gunakan: ' + credentials[role || 'member']);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-500">
      <button 
        onClick={onBack}
        className="self-start p-2 mb-8 bg-slate-50 rounded-2xl text-slate-400 active:scale-90 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>

      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Login Portal.</h1>
        <p className="text-slate-400 font-medium text-sm">Silahkan masuk ke sistem PGRI Digital Pasaman.</p>
      </div>

      <div className="flex bg-slate-100 p-1 rounded-2xl mb-8 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setRole('member')}
          className={`shrink-0 flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${role === 'member' ? 'bg-white shadow-sm text-red-600' : 'text-slate-400'}`}
        >
          Anggota
        </button>
        <button 
          onClick={() => setRole('treasurer')}
          className={`shrink-0 flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${role === 'treasurer' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-400'}`}
        >
          Bendahara
        </button>
        <button 
          onClick={() => setRole('admin')}
          className={`shrink-0 flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${role === 'admin' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}
        >
          Admin
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100 animate-pulse">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ID Pengguna</label>
          <input 
            type="text" 
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username/NIP..."
            className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-4 focus:ring-red-100 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
          <input 
            type="password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-slate-50 border-none px-6 py-4 rounded-2xl focus:ring-4 focus:ring-red-100 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-300"
          />
        </div>

        <div className="pt-4 space-y-3">
          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-5 rounded-3xl font-black text-sm shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
                role === 'treasurer' ? 'bg-amber-500 text-white shadow-amber-200' : 
                role === 'admin' ? 'bg-slate-900 text-white shadow-slate-200' : 'bg-red-600 text-white shadow-red-200'
            }`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'MASUK SEKARANG'}
          </button>

          <div className="flex items-center gap-4 py-2">
            <div className="h-px bg-slate-100 flex-1"></div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Atau</span>
            <div className="h-px bg-slate-100 flex-1"></div>
          </div>

          <button 
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-5 bg-white border-2 border-slate-100 rounded-3xl font-black text-sm text-slate-700 shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-3 hover:bg-slate-50"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            MASUK DENGAN GOOGLE
          </button>
          
          <button 
            type="button"
            onClick={onRegister}
            className="mt-4 w-full py-4 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:text-slate-800 transition-colors"
          >
            Belum punya akun? <span className="text-red-600 underline">Isi Form Pendaftaran Manual</span>
          </button>
        </div>
      </form>

      <div className="mt-auto pt-10 text-center">
         <p className="text-xs text-slate-400 leading-relaxed">
           Lupa password? Hubungi Admin Cabang. <br/><span className="text-slate-900 font-black cursor-pointer uppercase text-[10px] tracking-widest border-b border-slate-200">Bantuan Helpdesk</span>
         </p>
      </div>
    </div>
  );
};
