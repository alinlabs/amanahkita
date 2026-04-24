import React from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Play } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 15 } },
};

export default function BagianUtama() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex justify-center pt-16 pb-20 overflow-hidden">
      {/* Latar Belakang Cahaya Lembut */}
      <div className="absolute top-0 right-0 -mr-[10vw] -mt-[10vw] w-[50vw] max-w-[800px] aspect-square rounded-full bg-emerald-100/50 blur-[100px] pointer-events-none opacity-60 mix-blend-multiply" />
      <div className="absolute bottom-10 left-0 -ml-[10vw] w-[40vw] max-w-[600px] aspect-square rounded-full bg-blue-50/50 blur-[80px] pointer-events-none opacity-60 mix-blend-multiply" />
      
      {/* Hamparan Pola Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 flex flex-col items-center">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full max-w-4xl mx-auto flex flex-col items-center text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-neutral-200/60 shadow-sm mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-bold text-neutral-700 tracking-wide uppercase">
              Penerimaan Siswa Baru Dibuka
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-[12vw] sm:text-7xl lg:text-[90px] font-extrabold text-neutral-900 tracking-tight leading-[0.9] mb-8"
          >
            Adab Dulu, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-emerald-600 to-teal-800">
              Ilmu Kemudian.
            </span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg sm:text-xl text-neutral-500 leading-relaxed max-w-2xl font-medium mb-10"
          >
            MTs Salafiyah memadukan kemurnian manhaj salaf dengan kecanggihan teknologi modern. 
            Didukung sistem monitoring AMANAH real-time untuk masa depan gilang-gemilang.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link 
              to="/pendaftaran" 
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-4 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-full shadow-lg shadow-neutral-900/10 transition-all active:scale-95 group"
            >
              Mari Bergabung <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button 
              onClick={() => document.getElementById('profil')?.scrollIntoView({ behavior: 'smooth' })}
              type="button"
              className="w-full sm:w-auto cursor-pointer inline-flex justify-center items-center gap-3 px-8 py-4 bg-white/80 hover:bg-white text-neutral-700 font-semibold rounded-full shadow-sm border border-neutral-200/80 backdrop-blur-sm transition-all active:scale-95 group"
            >
               <span className="flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                  <Play className="w-3 h-3 ml-0.5 fill-current" />
               </span>
               Jelajahi Profil
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 pt-8 border-t border-neutral-200/50 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
             <div className="flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-opacity">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-semibold text-neutral-600">Kurikulum Berbasis Karakter</span>
             </div>
             <div className="flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-opacity">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-semibold text-neutral-600">Terintegrasi Sistem AMANAH</span>
             </div>
          </motion.div>
        </motion.div>
        
        {/* Hamparan Gambar Halus */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 40 }}
          className="w-full mt-20 relative max-w-5xl mx-auto"
        >
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative rounded-[2.5rem] bg-white border border-neutral-100 shadow-2xl shadow-neutral-200/50 p-3 sm:p-4 rotate-1 hover:rotate-0 transition-transform duration-700 ease-out z-10"
          >
            <div className="relative overflow-hidden rounded-[2rem] aspect-[16/9] sm:aspect-[21/9] group">
               <motion.img 
                 whileHover={{ scale: 1.05 }}
                 transition={{ duration: 0.7, ease: "easeOut" }}
                 src="https://placehold.co/2000x1000?text=gambar" 
                 alt="Siswa Belajar" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/40 to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="font-bold text-xl sm:text-2xl drop-shadow-md">Lingkungan Edukatif Islami</p>
                    <p className="text-white/80 font-medium text-sm sm:text-base mt-1 drop-shadow">Didukung fasilitas asrama dan laboratorium modern.</p>
                  </div>
               </div>
            </div>
          </motion.div>
          
          <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-white/90 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-5 sm:rotate-3">
             <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7" />
             </div>
             <div>
                <p className="font-extrabold text-neutral-900 leading-tight">Akreditasi A</p>
                <p className="text-sm font-medium text-neutral-500 mt-1">Lembaga Unggulan</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
