import React from 'react';
import { useLocation, Link } from 'react-router';
import { cn } from '../../utilitas/cn';
import { LayoutDashboard, Users, BookOpen, Clock, Fingerprint, LogOut } from 'lucide-react';
import { motion } from 'motion/react';
import TombolInstalPWA from '../antarmuka/TombolInstalPWA';

export default function BilahSisiDesktop() {
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');

  const adminLinks = [
    { name: 'Dasbor', path: '/dash/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Data Siswa', path: '/dash/admin/siswa', icon: <Users className="w-5 h-5" /> },
    { name: 'Data Mapel', path: '/dash/admin/mapel', icon: <BookOpen className="w-5 h-5" /> },
    { name: 'Jadwal Kelas', path: '/dash/admin/jadwal', icon: <Clock className="w-5 h-5" /> },
    { name: 'Absensi', path: '/dash/admin/absensi', icon: <Fingerprint className="w-5 h-5" /> },
  ];

  const guruLinks = [
    { name: 'Dasbor Guru', path: '/dash/guru', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Absensi Kelas', path: '/dash/guru/absen', icon: <Fingerprint className="w-5 h-5" /> },
  ];

  const links = isAdmin ? adminLinks : guruLinks;

  return (
    <div className="bg-white/80 backdrop-blur-xl border-r border-neutral-200/60 h-full w-full flex flex-col pt-8 pb-4">
      <div className="px-8 pb-8 relative">
        <h2 className="font-extrabold text-2xl text-neutral-900 tracking-tight flex items-center leading-none">
          <img src="/images/logo.png" alt="Portal Amanah" className="w-8 h-8 mr-2 object-contain" />
          AMANAH <span className="text-emerald-500 ml-1">.</span>
        </h2>
        <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 mt-2">
          {isAdmin ? 'Administrator Portal' : 'Portal Guru'}
        </p>
      </div>
      
      <div className="flex-1 px-4 flex flex-col gap-1 overflow-y-auto">
        <div className="px-4 py-3 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Utama</div>
        
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.path}
              to={link.path} 
              className={cn(
                "group relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300",
                isActive 
                  ? "text-emerald-700 bg-emerald-50/50" 
                  : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50/80"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-sidebar-indicator"
                  className="absolute inset-0 bg-emerald-50 border border-emerald-100/50 rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={cn("relative z-10 transition-colors", isActive ? "text-emerald-600" : "text-neutral-400 group-hover:text-neutral-900")}>
                {link.icon}
              </div>
              <span className="relative z-10">{link.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="px-4 mt-auto">
        <TombolInstalPWA />
        <Link to="/" className="group flex flex-row items-center gap-3 px-4 py-3 mt-2 text-red-600 hover:bg-red-50/80 rounded-xl text-sm font-semibold transition-colors duration-300">
          <LogOut className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
          Keluar Sistem
        </Link>
      </div>
    </div>
  );
}

