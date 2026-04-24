import React from 'react';
import { Fingerprint, Lock, ShieldCheck, Database, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

export default function PortalMasukAmanah() {
  return (
    <section className="py-32 px-6 lg:px-8 bg-[#050505] text-white relative overflow-hidden">
       {/* Deep Space Atmosphere */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-emerald-900/40 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50" />
       
       <div className="max-w-7xl mx-auto relative z-10">
         <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
            
            {/* Left side text explanation */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
            >
              <div className="inline-flex items-center justify-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
                <Database className="w-3.5 h-3.5" /> Teknologi Internal
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Gerbang Pintar <br className="hidden sm:block" />
                <span className="text-emerald-400 italic">Sistem AMANAH</span>
              </h2>
              <p className="text-neutral-400 text-lg sm:text-xl font-medium leading-relaxed mb-10">
                Aplikasi Monitoring Absensi & Nilai Aktivitas Harian (AMANAH). Inovasi digital untuk mendata kehadiran via sensor RFID dengan rekapitulasi real-time tingkat tinggi.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 text-left">
                <div className="bg-white/5 backdrop-blur-sm p-6 border border-white/10 rounded-3xl">
                  <Fingerprint className="w-8 h-8 text-emerald-400 mb-4" />
                  <h4 className="text-lg font-bold text-white mb-2">Presensi Nirkontak</h4>
                  <p className="text-sm text-neutral-400 font-medium">Cukup tap ID Card di kiosk, sistem otomatis membaca dan memperbarui database kelas.</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm p-6 border border-white/10 rounded-3xl">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
                  <h4 className="text-lg font-bold text-white mb-2">Akses Terotorisasi</h4>
                  <p className="text-sm text-neutral-400 font-medium">Hanya Admin, Guru, dan perangkat keras terdaftar yang memiliki otoritas akses jaringan.</p>
                </div>
              </div>
            </motion.div>

            {/* Right side CTA Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 50 }}
              viewport={{ once: true }}
              className="w-full max-w-md"
            >
               <div className="bg-white/5 backdrop-blur-2xl p-2 rounded-[2.5rem] border border-white/10 shadow-[0_30px_100px_-20px_rgba(16,185,129,0.3)]">
                 <div className="bg-[#0a0a0a] rounded-[2rem] p-10 flex flex-col items-center text-center border border-white/5 border-t-white/10">
                    
                    <div className="w-24 h-24 bg-gradient-to-b from-neutral-800 to-neutral-900 rounded-2xl flex items-center justify-center mb-8 shadow-inner border border-neutral-800">
                      <Lock className="w-10 h-10 text-neutral-300" />
                    </div>
                    
                    <h3 className="text-3xl font-extrabold text-white tracking-tight mb-3">Portal Akses</h3>
                    <p className="text-neutral-500 font-medium text-[15px] mb-10 leading-relaxed max-w-[250px]">
                      Halaman otorisasi bagi Tenaga Pendidik dan Administrator Sistem.
                    </p>
                    
                    <Link 
                      to="/auth" 
                      className="group w-full flex justify-center items-center gap-3 py-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-lg rounded-2xl transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
                    >
                      Login Sistem <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                 </div>
               </div>
            </motion.div>
            
         </div>
       </div>
    </section>
  );
}
