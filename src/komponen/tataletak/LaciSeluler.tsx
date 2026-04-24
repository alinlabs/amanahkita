import React, { useEffect } from 'react';
import { X, LayoutDashboard, Users, BookOpen, Clock, Fingerprint, LogOut } from 'lucide-react';
import { useLocation, Link } from 'react-router';
import { cn } from '../../utilitas/cn';

interface LaciSelulerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LaciSeluler({ isOpen, onClose }: LaciSelulerProps) {
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');

  // Mencegah scroll pada body saat drawer terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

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
    <>
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div 
        className={cn(
          "fixed inset-y-0 left-0 w-[280px] bg-white z-[70] transform transition-transform duration-300 ease-[0.16,1,0.3,1] lg:hidden flex flex-col shadow-2xl rounded-r-3xl border-r border-neutral-100",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-neutral-100/50">
          <div className="flex items-center gap-2">
            <img src="/images/logo.png" alt="Portal Amanah" className="w-8 h-8 object-contain" />
            <div>
              <h2 className="font-extrabold text-xl text-neutral-900 leading-none tracking-tight">AMANAH <span className="text-emerald-500">.</span></h2>
              <p className="text-[9px] uppercase font-bold tracking-widest text-neutral-400 mt-1">
                {isAdmin ? 'Administrator Portal' : 'Portal Guru'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 transition-colors bg-neutral-50 border border-neutral-200/50">
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex-1 py-6 px-4 flex flex-col gap-1 overflow-y-auto">
          <div className="px-4 py-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Utama</div>
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path}
                to={link.path} 
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all",
                  isActive 
                    ? "bg-emerald-50 text-emerald-700" 
                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                )}
              >
                <div className={cn(isActive ? "text-emerald-600" : "text-neutral-400")}>
                  {link.icon}
                </div>
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 px-6 border-t border-neutral-100/50 mt-auto">
          <Link to="/" onClick={onClose} className="flex items-center justify-center gap-3 w-full py-4 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-xl text-sm font-bold transition-colors">
            <LogOut className="w-4 h-4" />
            Keluar Sistem
          </Link>
        </div>
      </div>
    </>
  );
}

