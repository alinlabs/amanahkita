import React from 'react';
import { Menu, Fingerprint } from 'lucide-react';
import TombolInstalPWA from '../antarmuka/TombolInstalPWA';

interface BilahNavigasiSelulerProps {
  onMenuClick: () => void;
}

export default function BilahNavigasiSeluler({ onMenuClick }: BilahNavigasiSelulerProps) {
  return (
    <div className="h-16 flex items-center px-5 justify-between w-full">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-xl hover:bg-neutral-100 text-neutral-700 transition-colors active:scale-95"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-extrabold flex items-center gap-2 text-neutral-900 tracking-tight">
          <img src="/images/logo.png" alt="Portal Amanah" className="w-6 h-6 object-contain" />
          AMANAH<span className="text-emerald-500">.</span>
        </span>
      </div>
      <div className="flex items-center gap-3">
        <TombolInstalPWA />
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-100 to-teal-200 border border-emerald-200 flex items-center justify-center font-bold text-emerald-800 text-sm shadow-sm">
          A
        </div>
      </div>
    </div>
  );
}
