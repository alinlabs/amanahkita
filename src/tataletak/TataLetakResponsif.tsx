import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utilitas/cn';
import BilahSisiDesktop from '../komponen/tataletak/BilahSisiDesktop';
import BilahNavigasiSeluler from '../komponen/tataletak/BilahNavigasiSeluler';
import LaciSeluler from '../komponen/tataletak/LaciSeluler';
import NavigasiBawahSeluler from '../komponen/tataletak/NavigasiBawahSeluler';

export default function TataLetakResponsif() {
  const [isLaciSelulerOpen, setIsLaciSelulerOpen] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-neutral-50/50 font-sans text-neutral-900 selection:bg-emerald-200 selection:text-emerald-900 overflow-hidden">
      {/* 
        Bilah Sisi Desktop 
        Tersembunyi di seluler. Lebar tetap, tidak mengecil.
      */}
      <aside className="hidden lg:flex flex-col w-[280px] shrink-0 z-40 bg-white shadow-[1px_0_40px_rgba(0,0,0,0.02)]">
        <BilahSisiDesktop />
      </aside>

      {/* 
        Laci Seluler 
        Ditampilkan sepenuhnya di atas segalanya untuk perangkat seluler.
      */}
      <LaciSeluler
        isOpen={isLaciSelulerOpen}
        onClose={() => setIsLaciSelulerOpen(false)}
      />

      {/* 
        Area Konten Utama
      */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden relative">
        {/* Bilah Navigasi Seluler */}
        <header className="lg:hidden shrink-0 z-30 bg-white/80 backdrop-blur-md shadow-sm border-b border-neutral-200/50">
          <BilahNavigasiSeluler onMenuClick={() => setIsLaciSelulerOpen(true)} />
        </header>

        {/* Konten Rute Dinamis */}
        {/* Menambahkan pb-20 (80px) pada seluler agar konten tidak terhalang Navigasi Bawah */}
        <main ref={mainRef} className={cn("flex-1 w-full p-4 sm:p-6 lg:p-8 xl:p-10 overflow-y-auto overflow-x-hidden relative", location.pathname.startsWith('/dash/admin') ? "pb-24 sm:pb-24" : "")}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-7xl mx-auto flex flex-col min-h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Navigasi Bawah Seluler (hanya rute admin) */}
        <NavigasiBawahSeluler />
      </div>
    </div>
  );
}
