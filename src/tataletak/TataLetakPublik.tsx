import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { BookMarked, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TombolInstalPWA from '../komponen/antarmuka/TombolInstalPWA';

export default function TataLetakPublik() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-neutral-900 selection:bg-emerald-200 selection:text-emerald-900 flex flex-col">
      {/* Header Tetap */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ease-out bg-white/80 backdrop-blur-md border-b border-neutral-100 px-4 sm:px-6 lg:px-8 ${scrolled ? 'py-3 shadow-sm' : 'py-5'}`}
      >
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group outline-none rounded-2xl focus-visible:ring-2 focus-visible:ring-emerald-500">
            <div className="w-10 h-10 flex items-center justify-center shrink-0">
              <img src="/images/logo.png" alt="MTs Salafiyah" className="w-10 h-10 object-contain group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-[17px] font-extrabold tracking-tight text-neutral-900 leading-none">
                MTs Salafiyah
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-widest text-emerald-600 mt-1 opacity-80">
                Pondok Pesantren
              </span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-2">
            <Link 
              to="/pendaftaran" 
              className="px-6 py-3 text-sm font-semibold rounded-full text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-all"
            >
              Pendaftaran
            </Link>
            <Link 
              to="/auth" 
              className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition-all shadow-md active:scale-95 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">Portal AMANAH <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
            </Link>
            <TombolInstalPWA />
          </div>

          <div className="flex lg:hidden items-center gap-3">
             <TombolInstalPWA />
             <button 
               className="p-2 rounded-full hover:bg-neutral-100 transition-colors text-neutral-600"
               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
               aria-label="Toggle menu"
             >
               {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </button>
          </div>
        </div>
      </header>

      {/* Menu Seluler */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-24 z-40 lg:hidden"
          >
            <div className="bg-white/80 backdrop-blur-3xl border border-white/40 shadow-2xl rounded-3xl p-6 flex flex-col gap-4">
              <Link 
                to="/pendaftaran" 
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-neutral-50 text-neutral-900 font-semibold active:scale-95 transition-transform"
              >
                Pendaftaran Siswa Baru
                <ArrowRight className="w-5 h-5 opacity-50" />
              </Link>
              <Link 
                to="/auth" 
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform"
              >
                Portal Sistem AMANAH
                <ArrowRight className="w-5 h-5 opacity-90" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col w-full">
        <Outlet />
      </main>

      {/* Footer Minimal Modern */}
      <footer className="bg-white border-t border-neutral-100 py-12 sm:py-16 px-6 lg:px-12 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 flex items-center justify-center">
                <img src="/images/logo.png" alt="MTs Salafiyah" className="w-8 h-8 object-contain" />
             </div>
             <p className="font-semibold text-neutral-600">
               MTs Salafiyah &copy; {new Date().getFullYear()}
             </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-neutral-500 font-medium">
            <Link to="/" className="hover:text-emerald-600 transition-colors">Visi & Misi</Link>
            <Link to="/" className="hover:text-emerald-600 transition-colors">Program</Link>
            <Link to="/" className="hover:text-emerald-600 transition-colors">Fasilitas</Link>
            <Link to="/" className="hover:text-emerald-600 transition-colors">Kontak</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
