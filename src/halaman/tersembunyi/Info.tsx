import React from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function InfoGhost() {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen bg-black relative overflow-hidden">
      <img
        src="https://yedepe.com/wp-content/uploads/2025/10/Kuntilanak-Lucu-780x441.jpg"
        alt="Info"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={() => navigate(-1)}
        className="fixed bottom-6 right-6 text-xs bg-white/10 hover:bg-white/20 text-white/70 px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm border border-white/10 transition-all"
      >
        <ArrowLeft className="w-3 h-3" />
        Kembali
      </motion.button>
    </div>
  );
}
