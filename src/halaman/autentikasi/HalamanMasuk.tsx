import React, { useState } from 'react';
import { Link } from 'react-router';
import { Fingerprint, ArrowLeft, Mail, Lock, ShieldCheck, Sparkles, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utilitas/cn';
import SEO from '../../komponen/SEO';

export default function HalamanMasuk() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate login
    setTimeout(() => {
      setIsSubmitting(false);
      // Logic for actual routing should be handled here
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-white font-sans">
      <SEO 
        title="Masuk ke Portal AMANAH" 
        description="Masuk ke sistem AMANAH MTs Salafiyah untuk melihat data kehadiran, absensi, dan jadwal pelajaran."
      />
      {/* LEFT COLUMN / BRAND IDENTITY (Tersembunyi di seluler) */}
      <div className="hidden lg:flex w-5/12 relative flex-col justify-between overflow-hidden bg-neutral-900 p-12 lg:p-16">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[500px] h-[500px] rounded-full bg-emerald-600/30 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay" />

        {/* Top Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative z-10"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm font-bold bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-full backdrop-blur-md border border-white/10">
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </Link>
        </motion.div>

        {/* Hero Concept Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 max-w-md my-auto pt-10"
        >
          <div className="w-16 h-16 flex items-center justify-center mb-8">
            <img src="/images/logo.png" alt="Portal Amanah" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Portal <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">AMANAH</span>
          </h1>
          <p className="text-lg text-neutral-400 leading-relaxed font-medium">
            Sistem Terpadu Monitoring Absensi & Nilai Aktivitas Harian. Mengintegrasikan data pendidikan secara realtime dan akurat.
          </p>

          <div className="mt-12 space-y-4">
             {[
               { icon: ShieldCheck, title: "Sistem Terenkripsi", desc: "Data otentikasi dijaga dengan perisai keamanan tingkat tinggi." },
               { icon: Sparkles, title: "Antarmuka Dinamis", desc: "Pengalaman pengguna interaktif, dirancang untuk kenyamanan." }
             ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-white-5 border border-white/10 backdrop-blur-md hover:bg-white/5 transition-colors">
                   <div className="w-12 h-12 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center shrink-0">
                     <feature.icon className="w-6 h-6" />
                   </div>
                   <div className="pt-0.5">
                     <h4 className="text-white font-bold text-sm mb-1">{feature.title}</h4>
                     <p className="text-neutral-400 text-xs leading-relaxed font-medium">{feature.desc}</p>
                   </div>
                </div>
             ))}
          </div>
        </motion.div>
        
        {/* Footer info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative z-10 flex items-center gap-4 text-xs font-bold text-neutral-500"
        >
          <span>&copy; {new Date().getFullYear()} Yayasan MTs Salafiyah</span>
          <span className="w-1 h-1 rounded-full bg-neutral-600" />
          <span>Versi 2.1.0</span>
        </motion.div>
      </div>

      {/* RIGHT COLUMN / FORM AREA */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 bg-white relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md mx-auto"
        >
          {/* Mobile Header Branding */}
          <div className="lg:hidden flex items-center gap-4 mb-10">
            <div className="w-14 h-14 flex items-center justify-center">
              <img src="/images/logo.png" alt="Portal Amanah" className="w-14 h-14 object-contain" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight leading-none mb-1">Portal AMANAH</h2>
              <p className="text-[11px] font-extrabold text-emerald-600 uppercase tracking-widest bg-emerald-50 w-fit px-2 py-0.5 rounded-md">Sistem Akademik</p>
            </div>
          </div>

          <div className="mb-10 lg:mb-12">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight mb-3">Selamat Datang</h2>
            <p className="text-neutral-500 text-base font-medium">Silakan masuk menggunakan identitas Anda yang terdaftar pada sistem kami.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-5">
              {/* Email / NIP Input */}
              <div className="relative group">
                <label htmlFor="email" className="block text-sm font-bold text-neutral-800 mb-2 ml-1">
                  Alamat Email / NIP
                </label>
                <div className="relative">
                  <Mail className={cn("absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300", focusedField === 'email' ? "text-emerald-600" : "text-neutral-400")} />
                  <input
                    id="email"
                    name="email"
                    type="text"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Masukkan Email atau NIP"
                    className="appearance-none block w-full pl-12 pr-4 py-3.5 bg-neutral-50 border border-neutral-200/60 rounded-2xl text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 sm:text-sm font-medium transition-all duration-300"
                  />
                  {/* Focus Glow */}
                  <div className={cn("absolute inset-0 rounded-2xl ring-2 ring-emerald-500/20 blur-sm -z-10 transition-opacity duration-300 pointer-events-none", focusedField === 'email' ? "opacity-100" : "opacity-0")} />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative group">
                <label htmlFor="password" className="block text-sm font-bold text-neutral-800 mb-2 ml-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className={cn("absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-300", focusedField === 'password' ? "text-emerald-600" : "text-neutral-400")} />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Masukkan kata sandi Anda"
                    className="appearance-none block w-full pl-12 pr-4 py-3.5 bg-neutral-50 border border-neutral-200/60 rounded-2xl text-neutral-900 placeholder-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 sm:text-sm font-medium transition-all duration-300"
                  />
                  {/* Focus Glow */}
                  <div className={cn("absolute inset-0 rounded-2xl ring-2 ring-emerald-500/20 blur-sm -z-10 transition-opacity duration-300 pointer-events-none", focusedField === 'password' ? "opacity-100" : "opacity-0")} />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center">
                   <input
                     id="remember-me"
                     name="remember-me"
                     type="checkbox"
                     className="peer appearance-none w-5 h-5 border-2 border-neutral-300 rounded-md checked:bg-emerald-600 checked:border-emerald-600 transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 bg-white"
                   />
                   <Check className="absolute w-3.5 h-3.5 text-white stroke-[3] opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                </div>
                <label htmlFor="remember-me" className="block text-sm font-bold text-neutral-600 cursor-pointer select-none hover:text-neutral-900 transition-colors">
                  Ingat saya
                </label>
              </div>

              <div className="text-sm">
                <button type="button" className="font-bold cursor-pointer text-emerald-600 hover:text-emerald-700 transition-colors hover:underline underline-offset-4">
                  Lupa sandi?
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !email || !password}
              className="w-full relative flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-emerald-500/20 text-sm font-bold text-white bg-neutral-900 hover:bg-neutral-800 focus:outline-none focus:ring-4 focus:ring-neutral-900/10 transition-all active:scale-[0.98] mt-8 disabled:opacity-70 disabled:cursor-not-allowed group overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              
              <span className="relative z-10 flex items-center gap-2">
                 {isSubmitting ? (
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                 ) : (
                   <>Masuk ke Sistem <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></>
                 )}
              </span>
            </button>

            <div className="relative py-8">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-neutral-200/80" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-[11px] font-extrabold text-neutral-400 uppercase tracking-widest rounded-full">
                  Atau Akses Sebagai
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/dash/admin"
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-xl border border-emerald-200/50 text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 hover:border-emerald-300 transition-all active:scale-95 shadow-sm shadow-emerald-100/50"
              >
                Demo Admin
              </Link>
              <Link
                to="/dash/guru"
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-xl border border-blue-200/50 text-sm font-bold text-blue-700 bg-blue-50 hover:bg-blue-100/80 hover:border-blue-300 transition-all active:scale-95 shadow-sm shadow-blue-100/50"
              >
                Demo Guru
              </Link>
            </div>

            {/* Mobile Back Link */}
            <div className="mt-8 text-center lg:hidden flex justify-center">
              <Link to="/" className="text-sm font-bold text-neutral-500 hover:text-neutral-900 transition-colors hover:underline underline-offset-4">
                Kembali ke beranda
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

