import React from 'react';
import { useLocation, Link } from 'react-router';
import { LayoutDashboard, Users, BookOpen, Clock, Fingerprint } from 'lucide-react';
import { cn } from '../../utilitas/cn';

export default function NavigasiBawahSeluler() {
  const location = useLocation();
  const pathname = location.pathname;

  // Only render bottom nav for admin routes
  if (!pathname.startsWith('/dash/admin')) {
    return null;
  }

  const navItems = [
    { name: 'Dasbor', path: '/dash/admin', icon: <LayoutDashboard className="w-6 h-6" /> },
    { name: 'Siswa', path: '/dash/admin/siswa', icon: <Users className="w-6 h-6" /> },
    { name: 'Mapel', path: '/dash/admin/mapel', icon: <BookOpen className="w-6 h-6" /> },
    { name: 'Jadwal', path: '/dash/admin/jadwal', icon: <Clock className="w-6 h-6" /> },
    { name: 'Absensi', path: '/dash/admin/absensi', icon: <Fingerprint className="w-6 h-6" /> },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-40 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                isActive ? "text-emerald-600" : "text-neutral-500 hover:text-neutral-900"
              )}
            >
              <div className={cn("p-1 rounded-full", isActive ? "bg-emerald-50" : "")}>
                {React.cloneElement(item.icon as React.ReactElement, {
                  className: cn("w-5 h-5", isActive ? "text-emerald-600" : "text-neutral-500")
                })}
              </div>
              <span className={cn("text-[10px] sm:text-xs font-medium", isActive ? "text-emerald-600" : "text-neutral-500")}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
