
import React, { useState, useEffect } from 'react';
import { Member, SchoolLevel, MemberStatus } from '../types';
import { lookupTeacherData } from '../services/geminiService';
import { apiService } from '../services/apiService';
import { DEFAULT_AVATAR } from '../constants';

interface RegistrationFormProps {
  onSubmit: (member: Member) => void | Promise<void>;
  onCancel: () => void;
  initialData?: Member;
  existingMembers?: Member[];
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit, onCancel, initialData, existingMembers = [] }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    gender: 'L' as 'L' | 'P',
    birthPlace: '',
    birthDate: '',
    address: '',
    nip: '',
    nuptk: '',
    schoolName: '',
    level: SchoolLevel.SD,
    subject: '',
    phoneNumber: '',
  });
  
  const [lookupId, setLookupId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [lookupStatus, setLookupStatus] = useState<'idle' | 'searching' | 'success' | 'error' | 'invalid'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const initialSchoolInputType = initialData ? 'manual' : 'dropdown';
  const [schoolInputType, setSchoolInputType] = useState<'dropdown' | 'manual'>(initialSchoolInputType);

  const predefinedSchools: Record<SchoolLevel, string[]> = {
    [SchoolLevel.SLB]: ['SLB Negeri 1 Lubuk Sikaping', 'Lainnya (Ketik Manual)'],
    [SchoolLevel.TK]: ['TK Pembina Lubuk Sikaping', 'TK Pertiwi Lubuk Sikaping', 'TK Aisyiyah Lubuk Sikaping', 'Lainnya (Ketik Manual)'],
    [SchoolLevel.SD]: ['SDN 01 Pauh', 'SDN 05 Lubuk Sikaping', 'SDN 09 Koto Tinggi', 'SDN 11 Tanjung Beringin', 'SDN 19 Ambaia', 'SDN 22 Tampang', 'Lainnya (Ketik Manual)'],
    [SchoolLevel.SLTP]: ['SMPN 1 Lubuk Sikaping', 'SMPN 2 Lubuk Sikaping', 'SMPN 3 Lubuk Sikaping', 'MTsN 1 Pasaman', 'Lainnya (Ketik Manual)'],
    [SchoolLevel.SLTA]: ['SMAN 1 Lubuk Sikaping', 'SMAN 2 Lubuk Sikaping', 'SMKN 1 Lubuk Sikaping', 'MAN 1 Pasaman', 'Lainnya (Ketik Manual)'],
  };

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName,
        email: initialData.email || '',
        gender: initialData.gender || 'L',
        birthPlace: initialData.birthPlace || '',
        birthDate: initialData.birthDate || '',
        address: initialData.address || '',
        nip: initialData.nip,
        nuptk: initialData.nuptk,
        schoolName: initialData.schoolName,
        level: initialData.level,
        subject: initialData.subject,
        phoneNumber: initialData.phoneNumber,
      });
      const initialPhoto = initialData.photoUrl;
      const isDefault = initialPhoto === DEFAULT_AVATAR || (initialPhoto && initialPhoto.includes('api.dicebear.com'));
      setPhoto(isDefault ? null : initialPhoto || null);
      
      const schoolsForLevel = predefinedSchools[initialData.level] || [];
      if (!schoolsForLevel.includes(initialData.schoolName)) {
        setSchoolInputType('manual');
      } else {
        setSchoolInputType('dropdown');
      }
    }
  }, [initialData]);

  const executeLookup = async (id: string) => {
    if (!id || id.trim().length < 5) {
      setLookupStatus('invalid');
      setTimeout(() => setLookupStatus('idle'), 2000);
      return;
    }

    setIsSearching(true);
    setLookupStatus('searching');
    
    try {
      const data = await lookupTeacherData(id.trim());
      
      if (data && data.isVerified) {
        setFormData(prev => {
          const newLevel = (data.level?.toUpperCase() as SchoolLevel) || prev.level;
          const newSchoolName = data.schoolName || prev.schoolName;
          
          // Check if the AI returned school name is in our predefined list
          const schoolsForLevel = predefinedSchools[newLevel] || [];
          if (newSchoolName && !schoolsForLevel.includes(newSchoolName)) {
            setSchoolInputType('manual');
          } else {
            setSchoolInputType('dropdown');
          }
          
          return {
            ...prev,
            fullName: data.fullName || prev.fullName,
            nip: data.nip || (id.length === 18 ? id : prev.nip),
            nuptk: data.nuptk || (id.length === 16 ? id : prev.nuptk),
            schoolName: newSchoolName,
            level: newLevel,
            subject: data.subject || prev.subject,
          };
        });
        setLookupStatus('success');
      } else {
        setLookupStatus('error');
      }
    } catch (err) {
      console.error("Lookup error:", err);
      setLookupStatus('error');
    } finally {
      setIsSearching(false);
      // Keep success status visible longer, but clear error after 3s
      if (lookupStatus === 'error') {
        setTimeout(() => setLookupStatus('idle'), 3000);
      }
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi NIP/NUPTK Ganda (Hanya untuk pendaftaran baru)
    if (!initialData) {
      const cleanNip = formData.nip?.trim();
      const cleanNuptk = formData.nuptk?.trim();
      
      const isDuplicateNip = cleanNip && cleanNip !== '-' && existingMembers.some(m => m.nip?.trim() === cleanNip);
      const isDuplicateNuptk = cleanNuptk && cleanNuptk !== '-' && existingMembers.some(m => m.nuptk?.trim() === cleanNuptk);
      
      if (isDuplicateNip || isDuplicateNuptk) {
        setErrorMessage(`DATA GAGAL DIKIRIM: ${isDuplicateNip ? 'NIP' : 'NUPTK'} ini sudah terdaftar sebagai anggota PGRI Lubuk Sikaping. Silakan gunakan menu Login atau hubungi Admin.`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    
    setErrorMessage(null);
    setIsUploading(true);
    
    try {
      const defaultAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.email || formData.fullName)}`;
      let finalPhotoUrl = photo || defaultAvatar;
      
      // If there's a new file selected, upload it to Google Drive
      if (photoFile) {
        try {
          const uploadRes = await apiService.uploadFile(photoFile);
          finalPhotoUrl = uploadRes.url;
        } catch (uploadError: any) {
          console.error("Photo upload failed:", uploadError);
          const errorMsg = uploadError.message || "";
          
          // Force use initials for cloud data if upload fails to avoid Sheets cell limit (50k chars)
          finalPhotoUrl = defaultAvatar;
          
          if (errorMsg.includes("Quota") || errorMsg.includes("quota")) {
            alert("PERINGATAN: Foto gagal disimpan karena masalah Quota Google Drive (Folder belum diaktifkan/dibagikan dengan benar). Pendaftaran akan dilanjutkan menggunakan foto inisial standar agar data teks tetap tersimpan.");
          } else {
            alert("Foto gagal diunggah (Akses Drive Ditolak), pendaftaran tetap dilanjutkan dengan foto inisial standar.");
          }
        }
      } else if (finalPhotoUrl.startsWith('data:')) {
        // Safe guard: Never send raw base64 data to Google Sheets to avoid 50k character limit
        finalPhotoUrl = defaultAvatar;
      }
      
      const newMember: Member = {
        ...formData,
        id: initialData?.id || Math.random().toString(36).substr(2, 9),
        photoUrl: finalPhotoUrl,
        registrationDate: initialData?.registrationDate || new Date().toISOString(),
        status: initialData?.status || MemberStatus.PENDING
      };
      
      await onSubmit(newMember);
    } catch (error: any) {
      console.error("Submit error:", error);
      if (error?.message === 'DUPLICATE_ENTRY') {
        setErrorMessage("GAGAL DAFTAR: NIP atau NUPTK tersebut sudah terdaftar di database kami. Pendaftaran dibatalkan.");
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert("Gagal memproses pendaftaran. Periksa koneksi atau konfigurasi Cloud Anda.");
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-50 animate-in fade-in zoom-in-95 duration-500 pb-20">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-[#1a2b4b] mb-2 tracking-tight uppercase">
          {initialData ? 'Ubah Data' : 'Pendaftaran'}
        </h2>
        <div className="flex items-center gap-2">
           <div className="w-5 h-5 bg-red-600 rounded flex items-center justify-center text-white text-[8px] font-bold shadow-sm">PGRI</div>
           <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Portal Digital Lubuk Sikaping</p>
        </div>
      </div>

      {/* Pesan Error Ganda */}
      {errorMessage && (
        <div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-[32px] flex items-start gap-4 animate-in slide-in-from-top-4 duration-300">
          <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-red-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <h4 className="text-sm font-black text-red-900 uppercase tracking-tight mb-1">Terjadi Kesalahan</h4>
            <p className="text-xs font-bold text-red-700 leading-relaxed">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Identity Lookup Section */}
      {!initialData && (
        <div className={`mb-12 p-6 rounded-[32px] relative overflow-hidden transition-all duration-500 shadow-xl border-b-4 ${
          lookupStatus === 'searching' ? 'bg-indigo-900 border-indigo-400' : 
          lookupStatus === 'success' ? 'bg-emerald-900 border-emerald-400' :
          lookupStatus === 'error' ? 'bg-red-900 border-red-400 shake' :
          'bg-slate-900 border-slate-700'
        }`}>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-2 h-2 rounded-full ${lookupStatus === 'success' ? 'bg-emerald-400' : 'bg-red-500 animate-pulse'}`}></div>
              <label className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] block">
                Verifikasi NUPTK / NIP Cepat
              </label>
            </div>
            
            <div className="flex flex-col gap-3">
              <input 
                type="text"
                placeholder="Ketikan NIP atau NUPTK di sini..."
                className="w-full bg-white/10 border border-white/5 px-6 py-5 rounded-2xl text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-red-500 transition-all font-bold text-sm shadow-inner"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && executeLookup(lookupId)}
              />
              <button 
                type="button"
                onClick={() => executeLookup(lookupId)}
                disabled={isSearching || !lookupId}
                className={`w-full p-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
                  isSearching ? 'bg-indigo-600/50 text-white cursor-not-allowed' : 
                  lookupStatus === 'success' ? 'bg-emerald-500 text-white' :
                  'bg-red-600 text-white shadow-xl shadow-red-900/40 hover:bg-red-500 hover:-translate-y-0.5'
                }`}
              >
                {isSearching ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    PROSES PENCARIAN...
                  </>
                ) : lookupStatus === 'success' ? '✓ DATA DITEMUKAN' : 'VALIDASI SEKARANG'}
              </button>
            </div>
            
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <img src="https://pgrikulonprogo.or.id/wp-content/uploads/2020/11/Logo_new-removebg-preview.png" className="w-4 h-4" alt="PGRI Logo" />
                  <span className={`text-[9px] font-black uppercase tracking-widest ${lookupStatus === 'idle' ? 'text-slate-500' : 'text-slate-300'}`}>
                    Status: {lookupStatus === 'idle' ? 'Menunggu input' : 
                            lookupStatus === 'searching' ? 'Sinkronisasi GTK...' : 
                            lookupStatus === 'success' ? 'Data Ditemukan' : 'Data Tidak Ditemukan'}
                  </span>
               </div>
               {lookupStatus === 'success' && (
                 <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest animate-pulse">✓ Autopopulasi Aktif</span>
               )}
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-32 h-full bg-white/5 -skew-x-12 translate-x-16"></div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Photo Upload */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-40 h-40 rounded-[32px] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group transition-all hover:border-red-400 hover:bg-red-50/20 shadow-inner">
            {photo ? (
              <img src={photo} alt="Preview" className="w-full h-full object-cover" />
            ) : formData.email || formData.fullName ? (
              <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formData.email || formData.fullName)}`} alt="Default Initials" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300 mx-auto mb-2 group-hover:text-red-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                </svg>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">Foto Profil</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>
          <p className="text-[9px] font-bold text-slate-400 mt-3 uppercase tracking-widest leading-tight text-center max-w-[200px]">
            {photo ? 'Klik gambar untuk mengubah foto' : 'Klik untuk unggah foto atau gunakan default inisial'}
          </p>
        </div>

        {/* Basic Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputGroup label="Nama Lengkap & Gelar" id="fullName">
            <input
              required
              id="fullName"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </InputGroup>

          <InputGroup label="Email / Akun Pembelajaran" id="email">
            <input
              required
              type="email"
              id="email"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </InputGroup>

          <InputGroup label="Jenis Kelamin" id="gender">
            <select
              id="gender"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none appearance-none font-bold text-slate-800"
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value as 'L' | 'P'})}
            >
              <option value="L">Laki-Laki (L)</option>
              <option value="P">Perempuan (P)</option>
            </select>
          </InputGroup>

          <div className="grid grid-cols-2 gap-4">
            <InputGroup label="Tempat Lahir" id="birthPlace">
              <input
                id="birthPlace"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
                value={formData.birthPlace}
                onChange={(e) => setFormData({...formData, birthPlace: e.target.value})}
              />
            </InputGroup>
            <InputGroup label="Tanggal Lahir" id="birthDate">
              <input
                type="date"
                id="birthDate"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
                value={formData.birthDate}
                onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
              />
            </InputGroup>
          </div>

          <InputGroup label="NIP (18 Digit)" id="nip">
            <div className="relative">
              <input
                id="nip"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800 pr-24"
                value={formData.nip}
                onChange={(e) => setFormData({...formData, nip: e.target.value})}
              />
              <button 
                type="button"
                onClick={() => executeLookup(formData.nip)}
                disabled={isSearching || !formData.nip}
                className="absolute right-2 top-2 bottom-2 px-4 bg-white shadow-sm border border-slate-100 rounded-xl text-[9px] font-black text-indigo-600 uppercase tracking-widest hover:bg-indigo-50 transition-colors"
              >
                {isSearching ? '...' : 'Tarik'}
              </button>
            </div>
          </InputGroup>

          <InputGroup label="NUPTK (16 Digit)" id="nuptk">
            <div className="relative">
              <input
                id="nuptk"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800 pr-24"
                value={formData.nuptk}
                onChange={(e) => setFormData({...formData, nuptk: e.target.value})}
              />
              <button 
                type="button"
                onClick={() => executeLookup(formData.nuptk)}
                disabled={isSearching || !formData.nuptk}
                className="absolute right-2 top-2 bottom-2 px-4 bg-white shadow-sm border border-slate-100 rounded-xl text-[9px] font-black text-indigo-600 uppercase tracking-widest hover:bg-indigo-50 transition-colors"
              >
                {isSearching ? '...' : 'Tarik'}
              </button>
            </div>
          </InputGroup>

          <InputGroup label="Nomor WhatsApp" id="phoneNumber">
            <input
              required
              id="phoneNumber"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
              placeholder="0812..."
            />
          </InputGroup>
        </div>

        <InputGroup label="Alamat Domisili" id="address">
          <textarea
            id="address"
            rows={3}
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800 resize-none"
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            placeholder="Ketik alamat lengkap Anda..."
          />
        </InputGroup>

        {/* Education & Role info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputGroup label="Jenjang" id="level">
            <select
              id="level"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none appearance-none font-bold text-slate-800"
              value={formData.level}
              onChange={(e) => {
                const newLevel = e.target.value as SchoolLevel;
                setFormData({...formData, level: newLevel, schoolName: ''});
                setSchoolInputType('dropdown');
              }}
            >
              <option value={SchoolLevel.SLB}>SLB (Sekolah Luar Biasa)</option>
              <option value={SchoolLevel.TK}>TK/PAUD</option>
              <option value={SchoolLevel.SD}>SD (Sekolah Dasar)</option>
              <option value={SchoolLevel.SLTP}>SLTP (SMP/MTs)</option>
              <option value={SchoolLevel.SLTA}>SLTA (SMA/MA/SMK)</option>
            </select>
          </InputGroup>

          <div className="md:col-span-2">
            <InputGroup label="Unit Kerja / Nama Sekolah" id="schoolName">
              {schoolInputType === 'dropdown' ? (
                <select
                  id="schoolName"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none appearance-none font-bold text-slate-800"
                  value={formData.schoolName}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === 'Lainnya (Ketik Manual)') {
                      setSchoolInputType('manual');
                      setFormData({ ...formData, schoolName: '' });
                    } else {
                      setFormData({ ...formData, schoolName: val });
                    }
                  }}
                  required
                >
                  <option value="" disabled>-- Pilih Sekolah --</option>
                  {(predefinedSchools[formData.level] || []).map((school, i) => (
                    <option key={i} value={school}>{school}</option>
                  ))}
                </select>
              ) : (
                <div className="flex gap-2">
                  <input
                    required
                    id="schoolName"
                    placeholder="Ketik nama sekolah..."
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
                    value={formData.schoolName}
                    onChange={(e) => setFormData({...formData, schoolName: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => {
                      setSchoolInputType('dropdown');
                      setFormData({...formData, schoolName: ''});
                    }}
                    className="px-4 py-4 rounded-2xl bg-slate-100 text-slate-500 font-bold text-xs uppercase hover:bg-slate-200 transition-colors"
                  >
                    Batal
                  </button>
                </div>
              )}
            </InputGroup>
          </div>
        </div>

        <InputGroup label="Mata Pelajaran yang Diampu" id="subject">
          <input
            required
            id="subject"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 focus:ring-red-100 outline-none transition-all font-bold text-slate-800"
            value={formData.subject}
            onChange={(e) => setFormData({...formData, subject: e.target.value})}
            placeholder="Contoh: Matematika, Guru Kelas, dll"
          />
        </InputGroup>

        <div className="flex gap-4 pt-6">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-5 rounded-3xl bg-slate-100 text-slate-500 font-black text-xs uppercase tracking-widest transition-all hover:bg-slate-200"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex-[2] bg-red-600 text-white px-6 py-5 rounded-3xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-red-200 hover:bg-red-700 hover:-translate-y-1 transition-all"
          >
            {initialData ? 'Perbarui Data' : 'Daftar & Terbitkan Kartu'}
          </button>
        </div>
      </form>

      <style>{`
        .shake {
          animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
          transform: translate3d(0, 0, 0);
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
};

const InputGroup: React.FC<{ label: string; id: string; children: React.ReactNode }> = ({ label, id, children }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={id} className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">
      {label}
    </label>
    {children}
  </div>
);
