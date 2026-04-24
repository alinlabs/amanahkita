import React, { useState, useEffect } from 'react';
import { Send, FileText, UserCircle, Users, MapPin, CheckCircle, Smartphone, Map, CreditCard, ChevronRight, Lock } from 'lucide-react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utilitas/cn';
import SEO from '../../komponen/SEO';

export default function Pendaftaran() {
  const [showToast, setShowToast] = useState(false);

  const initialFormData = {
    nama: '',
    nisn: '',
    nik: '',
    agama: 'Islam',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: 'L',
    asalSekolah: '',
    namaAyah: '',
    pekerjaanAyah: '',
    namaIbu: '',
    pekerjaanIbu: '',
    penghasilanOrtu: '',
    noWhatsapp: '',
    alamat: '',
    provinsi: '',
    kota: '',
    kecamatan: '',
    kelurahan: '',
    kodePos: '',
  };

  const [formData, setFormData] = useState(initialFormData);

  const [activeSection, setActiveSection] = useState<'pribadi' | 'ortu' | 'alamat'>('pribadi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  // Auto-scroll to top when section changes on mobile
  useEffect(() => {
    if (window.innerWidth < 768) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (name: string) => setFocusedInput(name);
  const handleBlur = () => setFocusedInput(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // [SIMULASI] Mengirim data pendaftaran
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      setFormData(initialFormData); // Reset form secara dinamis
      setActiveSection('pribadi'); // Kembali ke tab pertama
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      setTimeout(() => {
         setShowToast(false);
      }, 5000);
    }, 1500);
  };

  const isSubmitted = false; // Dummy, unused now

  const InputWrapper = ({ children, label, icon: Icon, required = false, name }: any) => {
    const isFocused = focusedInput === name;
    
    return (
       <div className="flex flex-col gap-1.5 relative">
          <label htmlFor={name} className="flex items-center gap-2 text-sm font-bold text-neutral-700 ml-1">
             <span className={cn("transition-colors", isFocused ? "text-emerald-600" : "text-neutral-400")}>
               <Icon className="w-4 h-4" />
             </span>
             {label}
             {required && <span className="text-rose-500">*</span>}
          </label>
          <div className="relative group">
            {children}
          </div>
       </div>
    );
  };

  const sections = [
    { id: 'pribadi', label: 'Data Calon Santri', icon: UserCircle, description: 'Informasi dasar pendaftar' },
    { id: 'ortu', label: 'Data Orang Tua', icon: Users, description: 'Informasi ayah, ibu, dan wali' },
    { id: 'alamat', label: 'Alamat Domisili', icon: MapPin, description: 'Tempat tinggal saat ini' }
  ] as const;

  return (
    <div className="w-full min-h-screen bg-neutral-50/30 pb-24 relative">
      <SEO 
        title="Pendaftaran Santri Baru" 
        description="Formulir pendaftaran santri baru (PPDB) MTs Salafiyah. Lengkapi formulir pendaftaran untuk menjadi bagian dari Madrasah Tsanawiyah kami."
      />
      {/* Toast Notifikasi Simulasi */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-neutral-900 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-neutral-900/20"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-neutral-900" />
            </div>
            <div>
              <p className="font-bold text-sm">Pendaftaran Sukses Terkirim!</p>
              <p className="text-xs text-neutral-400">Tim admisi akan segera menghubungi Anda.</p>
            </div>
            <button onClick={() => setShowToast(false)} className="ml-4 p-1 hover:bg-neutral-800 rounded-lg">
              <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Area */}
      <div className="w-full bg-white border-b border-neutral-200/60 pt-24 pb-12 sm:pt-32 sm:pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-50/50 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 font-bold text-xs text-emerald-700 tracking-widest uppercase mb-6">
               <FileText className="w-3.5 h-3.5" /> Formulir PPDB
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 mb-4 tracking-tight leading-tight">
              Pendaftaran<br/>Santri Baru
            </h1>
            <p className="text-lg text-neutral-500 font-medium">
              Lengkapi informasi di bawah ini untuk memulai proses pendaftaran di MTs Salafiyah. Pastikan data yang dimasukkan valid dan sesuai dokumen resmi.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar Navigation (Desktop) / Progress Tabs (Mobile) */}
          <div className="w-full lg:w-72 shrink-0 sticky top-24 z-30">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-2 border border-neutral-200/60 shadow-xl shadow-neutral-900/5 flex lg:flex-col overflow-x-auto no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] gap-2">
               {sections.map((sec, idx) => (
                 <button
                   key={sec.id}
                   type="button"
                   onClick={() => setActiveSection(sec.id)}
                   className={cn(
                     "relative flex items-center gap-4 px-4 py-3 sm:p-4 rounded-[1.5rem] text-left transition-all shrink-0 lg:shrink w-auto lg:w-full",
                     activeSection === sec.id 
                       ? "bg-neutral-900 text-white shadow-md shadow-neutral-900/10" 
                       : "hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900"
                   )}
                 >
                   <div className={cn(
                     "flex items-center justify-center w-10 h-10 rounded-xl transition-colors shrink-0",
                     activeSection === sec.id ? "bg-white/10 text-emerald-400" : "bg-neutral-100 text-neutral-400 group-hover:bg-neutral-200"
                   )}>
                     <sec.icon className="w-5 h-5" />
                   </div>
                   <div className="hidden sm:block whitespace-nowrap lg:whitespace-normal">
                     <p className={cn("text-sm font-bold", activeSection === sec.id ? "text-white" : "text-neutral-900")}>
                       {idx + 1}. {sec.label}
                     </p>
                     <p className={cn("text-xs font-medium mt-0.5", activeSection === sec.id ? "text-neutral-300" : "text-neutral-500")}>
                       {sec.description}
                     </p>
                   </div>
                 </button>
               ))}
            </div>
            
            <div className="hidden lg:flex items-start gap-3 mt-8 p-6 bg-neutral-100/50 rounded-2xl border border-neutral-200/50">
               <Lock className="w-5 h-5 text-neutral-400 shrink-0 mt-0.5" />
               <p className="text-xs text-neutral-500 font-medium leading-relaxed">
                 Data yang Anda masukkan dilindungi dengan enkripsi dan hanya digunakan untuk keperluan proses seleksi penerimaan santri baru.
               </p>
            </div>
          </div>

          {/* Form Content - Bento Grid Approach */}
          <div className="flex-1 w-full min-w-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                
                {/* SECTION 1: DATA PRIBADI */}
                {activeSection === 'pribadi' && (
                  <motion.div 
                    key="pribadi"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                  >
                    <div className="md:col-span-2 bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/60 shadow-sm">
                      <div className="mb-6">
                        <h3 className="text-xl font-extrabold text-neutral-900">Informasi Dasar</h3>
                        <p className="text-sm text-neutral-500 font-medium mt-1">Sesuai dengan dokumen resmi Ijazah/Akte Kelahiran.</p>
                      </div>
                      <div className="grid grid-cols-1 gap-6">
                        <InputWrapper label="Nama Lengkap" icon={UserCircle} required name="nama">
                          <input
                            type="text" name="nama" id="nama" required value={formData.nama} onChange={handleChange}
                            onFocus={() => handleFocus('nama')} onBlur={handleBlur}
                            className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                            placeholder="Cth: Ahmad Abdullah"
                          />
                        </InputWrapper>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <InputWrapper label="NISN" icon={CreditCard} required name="nisn">
                            <input
                              type="text" name="nisn" id="nisn" required value={formData.nisn} onChange={handleChange}
                              onFocus={() => handleFocus('nisn')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400 font-mono text-sm"
                              placeholder="Nomor Induk Siswa Nasional"
                            />
                          </InputWrapper>
                          <InputWrapper label="NIK" icon={CreditCard} required name="nik">
                            <input
                              type="text" name="nik" id="nik" required value={formData.nik} onChange={handleChange}
                              onFocus={() => handleFocus('nik')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400 font-mono text-sm"
                              placeholder="16 Digit NIK KK"
                            />
                          </InputWrapper>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/60 shadow-sm flex flex-col justify-between">
                      <div className="space-y-6">
                        <InputWrapper label="Jenis Kelamin" icon={Users} name="jenisKelamin">
                           <div className="grid grid-cols-2 gap-3 mt-2">
                             {['L', 'P'].map((jk) => (
                               <label key={jk} className={cn(
                                 "flex items-center justify-center gap-2 py-3 px-4 rounded-xl border cursor-pointer transition-all font-bold text-sm",
                                 formData.jenisKelamin === jk 
                                   ? "bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm" 
                                   : "bg-white border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:border-neutral-300"
                               )}>
                                 <input type="radio" name="jenisKelamin" value={jk} checked={formData.jenisKelamin === jk} onChange={handleChange} className="hidden" />
                                 {jk === 'L' ? 'Laki-laki' : 'Perempuan'}
                               </label>
                             ))}
                           </div>
                        </InputWrapper>

                        <InputWrapper label="Agama" icon={UserCircle} name="agama">
                          <select
                            name="agama" id="agama" value={formData.agama} onChange={handleChange}
                            onFocus={() => handleFocus('agama')} onBlur={handleBlur}
                            className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold text-neutral-900 appearance-none cursor-pointer"
                          >
                            <option value="Islam">Islam</option>
                            <option value="Lainnya">Lainnya</option>
                          </select>
                        </InputWrapper>
                      </div>
                    </div>

                    <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/60 shadow-sm">
                      <div className="space-y-6">
                        <InputWrapper label="Tempat & Tanggal Lahir" icon={MapPin} required name="tempatLahir">
                          <div className="flex gap-2">
                            <input
                              type="text" name="tempatLahir" id="tempatLahir" required value={formData.tempatLahir} onChange={handleChange}
                              onFocus={() => handleFocus('tempatLahir')} onBlur={handleBlur}
                              className="w-[60%] px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Kota Lahir"
                            />
                            <input
                              type="date" name="tanggalLahir" id="tanggalLahir" required value={formData.tanggalLahir} onChange={handleChange}
                              onFocus={() => handleFocus('tanggalLahir')} onBlur={handleBlur}
                              className="w-[40%] px-3 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold text-neutral-900 text-sm cursor-text"
                            />
                          </div>
                        </InputWrapper>

                        <InputWrapper label="Asal Sekolah (SD/MI)" icon={FileText} required name="asalSekolah">
                          <input
                            type="text" name="asalSekolah" id="asalSekolah" required value={formData.asalSekolah} onChange={handleChange}
                            onFocus={() => handleFocus('asalSekolah')} onBlur={handleBlur}
                            className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                            placeholder="Cth: MI Salafiyah 01"
                          />
                        </InputWrapper>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SECTION 2: DATA ORANG TUA */}
                {activeSection === 'ortu' && (
                  <motion.div 
                    key="ortu"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                  >
                     <div className="bg-blue-50/50 rounded-[2rem] p-6 sm:p-8 border border-blue-100/50 shadow-sm relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-6 opacity-10">
                         <Users className="w-24 h-24 text-blue-600" />
                       </div>
                       <div className="relative z-10 mb-6">
                         <h3 className="text-xl font-extrabold text-blue-900">Data Ayah</h3>
                         <p className="text-sm text-blue-600/80 font-medium mt-1">Lengkapi data ayah kandung/wali.</p>
                       </div>
                       <div className="space-y-6 relative z-10">
                          <InputWrapper label="Nama Ayah" icon={UserCircle} required name="namaAyah">
                            <input
                              type="text" name="namaAyah" required value={formData.namaAyah} onChange={handleChange}
                              onFocus={() => handleFocus('namaAyah')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-white rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Nama Lengkap Ayah"
                            />
                          </InputWrapper>
                          <InputWrapper label="Pekerjaan" icon={FileText} required name="pekerjaanAyah">
                            <input
                              type="text" name="pekerjaanAyah" required value={formData.pekerjaanAyah} onChange={handleChange}
                              onFocus={() => handleFocus('pekerjaanAyah')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-white rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Cth: Wiraswasta"
                            />
                          </InputWrapper>
                       </div>
                     </div>

                     <div className="bg-rose-50/50 rounded-[2rem] p-6 sm:p-8 border border-rose-100/50 shadow-sm relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-6 opacity-10">
                         <Users className="w-24 h-24 text-rose-600" />
                       </div>
                       <div className="relative z-10 mb-6">
                         <h3 className="text-xl font-extrabold text-rose-900">Data Ibu</h3>
                         <p className="text-sm text-rose-600/80 font-medium mt-1">Lengkapi data ibu kandung/wali.</p>
                       </div>
                       <div className="space-y-6 relative z-10">
                          <InputWrapper label="Nama Ibu" icon={UserCircle} required name="namaIbu">
                            <input
                              type="text" name="namaIbu" required value={formData.namaIbu} onChange={handleChange}
                              onFocus={() => handleFocus('namaIbu')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-white rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Nama Lengkap Ibu"
                            />
                          </InputWrapper>
                          <InputWrapper label="Pekerjaan" icon={FileText} required name="pekerjaanIbu">
                            <input
                              type="text" name="pekerjaanIbu" required value={formData.pekerjaanIbu} onChange={handleChange}
                              onFocus={() => handleFocus('pekerjaanIbu')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-white rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Cth: Ibu Rumah Tangga"
                            />
                          </InputWrapper>
                       </div>
                     </div>

                     <div className="md:col-span-2 bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/60 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
                        <InputWrapper label="Penghasilan Rata-Rata / Bulan" icon={CreditCard} name="penghasilanOrtu">
                          <select
                            name="penghasilanOrtu" value={formData.penghasilanOrtu} onChange={handleChange}
                            onFocus={() => handleFocus('penghasilanOrtu')} onBlur={handleBlur}
                            className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold text-neutral-700 appearance-none cursor-pointer"
                          >
                            <option value="">-- Pilih Range Penghasilan --</option>
                            <option value="< 1 Juta">Kurang dari Rp 1.000.000</option>
                            <option value="1 Juta - 3 Juta">Rp 1.000.000 - Rp 3.000.000</option>
                            <option value="3 Juta - 5 Juta">Rp 3.000.000 - Rp 5.000.000</option>
                            <option value="> 5 Juta">Lebih dari Rp 5.000.000</option>
                          </select>
                        </InputWrapper>
                        
                        <InputWrapper label="Nomor WhatsApp Aktif" icon={Smartphone} required name="noWhatsapp">
                           <div className="relative">
                             <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-neutral-400 border-r border-neutral-200 pr-3">+62</span>
                             <input
                               type="tel" name="noWhatsapp" required value={formData.noWhatsapp.replace(/^0/, '')} onChange={(e) => setFormData({...formData, noWhatsapp: e.target.value})}
                               onFocus={() => handleFocus('noWhatsapp')} onBlur={handleBlur}
                               className="w-full pl-16 pr-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-bold text-neutral-900 placeholder:text-neutral-300 font-mono text-lg tracking-wider"
                               placeholder="812xxxxxx"
                             />
                           </div>
                        </InputWrapper>
                     </div>
                  </motion.div>
                )}

                {/* SECTION 3: ALAMAT */}
                {activeSection === 'alamat' && (
                  <motion.div 
                    key="alamat"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                  >
                    <div className="md:col-span-2 bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/60 shadow-sm">
                       <div className="mb-6 flex items-center gap-3 border-b border-neutral-100 pb-4">
                         <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center text-neutral-500">
                           <Map className="w-6 h-6" />
                         </div>
                         <div>
                           <h3 className="text-xl font-extrabold text-neutral-900">Alamat Tempat Tinggal</h3>
                           <p className="text-sm text-neutral-500 font-medium">Berdasarkan KK atau domisili saat ini.</p>
                         </div>
                       </div>

                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                         <InputWrapper label="Provinsi" icon={MapPin} required name="provinsi">
                            <input
                              type="text" name="provinsi" required value={formData.provinsi} onChange={handleChange}
                              onFocus={() => handleFocus('provinsi')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Provinsi"
                            />
                         </InputWrapper>
                         <InputWrapper label="Kabupaten / Kota" icon={MapPin} required name="kota">
                            <input
                              type="text" name="kota" required value={formData.kota} onChange={handleChange}
                              onFocus={() => handleFocus('kota')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Kabupaten atau Kota Tegal"
                            />
                         </InputWrapper>
                         <InputWrapper label="Kecamatan" icon={MapPin} required name="kecamatan">
                            <input
                              type="text" name="kecamatan" required value={formData.kecamatan} onChange={handleChange}
                              onFocus={() => handleFocus('kecamatan')} onBlur={handleBlur}
                              className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                              placeholder="Kecamatan"
                            />
                         </InputWrapper>
                         
                         <div className="flex gap-4">
                           <div className="flex-1">
                             <InputWrapper label="Kelurahan / Desa" icon={MapPin} required name="kelurahan">
                                <input
                                  type="text" name="kelurahan" required value={formData.kelurahan} onChange={handleChange}
                                  onFocus={() => handleFocus('kelurahan')} onBlur={handleBlur}
                                  className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400"
                                  placeholder="Desa / Kel."
                                />
                             </InputWrapper>
                           </div>
                           <div className="w-1/3">
                             <InputWrapper label="Kode Pos" icon={MapPin} required name="kodePos">
                                <input
                                  type="text" name="kodePos" required value={formData.kodePos} onChange={handleChange}
                                  onFocus={() => handleFocus('kodePos')} onBlur={handleBlur}
                                  className="w-full px-5 py-3.5 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium font-mono text-center text-neutral-900 placeholder:text-neutral-400"
                                  placeholder="521xx"
                                />
                             </InputWrapper>
                           </div>
                         </div>

                         <div className="sm:col-span-2 mt-2">
                           <InputWrapper label="Detail Alamat (Jalan, RT/RW, Patokan)" icon={MapPin} required name="alamat">
                              <textarea
                                name="alamat" rows={3} required value={formData.alamat} onChange={handleChange}
                                onFocus={() => handleFocus('alamat')} onBlur={handleBlur}
                                className="w-full px-5 py-4 bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-neutral-900 placeholder:text-neutral-400 resize-none leading-relaxed"
                                placeholder="Cth: Jl. KH Hasyim Ashari No. 1, RT 01/RW 02. Depan masjid."
                              ></textarea>
                           </InputWrapper>
                         </div>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation & Submit Buttons */}
              <div className="bg-white/80 backdrop-blur-md rounded-[2rem] p-4 sm:p-6 border border-neutral-200/60 shadow-lg mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-6 z-40">
                 <div className="w-full sm:w-auto flex gap-2">
                    {activeSection !== 'pribadi' && (
                       <button
                         type="button"
                         onClick={() => setActiveSection(activeSection === 'alamat' ? 'ortu' : 'pribadi')}
                         className="w-full sm:w-auto px-6 py-3.5 font-bold text-neutral-600 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors text-sm"
                       >
                         Kembali
                       </button>
                    )}
                 </div>
                 
                 {activeSection !== 'alamat' ? (
                    <button
                      type="button"
                      onClick={() => setActiveSection(activeSection === 'pribadi' ? 'ortu' : 'alamat')}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 text-sm"
                    >
                      Selanjutnya <ChevronRight className="w-4 h-4" />
                    </button>
                 ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-extrabold transition-all shadow-xl shadow-emerald-600/20 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed text-sm"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <><Send className="w-4 h-4" /> Selesaikan Pendaftaran</>
                      )}
                    </button>
                 )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
