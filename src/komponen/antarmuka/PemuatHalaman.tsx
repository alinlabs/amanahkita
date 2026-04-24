import React from 'react';
import { motion } from 'motion/react';
import { Loader } from 'lucide-react';

interface PemuatHalamanProps {
  teks?: string;
  penuh?: boolean;
}

export default function PemuatHalaman({ teks = 'Memuat...', penuh = true }: PemuatHalamanProps) {
  return (
    <div className={`flex flex-col items-center justify-center w-full gap-5 bg-white/80 backdrop-blur-sm z-50 ${penuh ? 'min-h-[100vh] fixed inset-0' : 'min-h-[50vh]'}`}>
      <div className="relative flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-emerald-100"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.2, opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="relative z-10 bg-white p-3 rounded-full shadow-md"
        >
          <Loader className="w-8 h-8 text-emerald-600" />
        </motion.div>
      </div>
      
      <motion.p
        initial={{ opacity: 0.5, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
        className="font-semibold text-emerald-800 tracking-wide"
      >
        {teks}
      </motion.p>
    </div>
  );
}
