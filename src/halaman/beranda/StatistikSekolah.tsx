import React from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Users, BookOpenCheck, Award, MapPin } from 'lucide-react';

const stats = [
  { label: "Siswa Aktif", value: "850+", icon: <Users className="w-5 h-5 lg:w-6 lg:h-6" /> },
  { label: "Tenaga Pengajar", value: "64", icon: <BookOpenCheck className="w-5 h-5 lg:w-6 lg:h-6" /> },
  { label: "Penghargaan", value: "120+", icon: <Award className="w-5 h-5 lg:w-6 lg:h-6" /> },
  { label: "Luas Area (m²)", value: "5400", icon: <MapPin className="w-5 h-5 lg:w-6 lg:h-6" /> },
];

export default function StatistikSekolah() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 lg:py-24 bg-neutral-900 border-t border-neutral-800 relative overflow-hidden text-white">
       {/* Background effect */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-[16/5] bg-gradient-to-r from-emerald-600/20 via-teal-900/20 to-emerald-600/20 blur-2xl lg:blur-3xl opacity-50 rounded-full" />
       
       <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-12">
             {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                  className="flex flex-col items-center text-center"
                >
                   <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white/10 rounded-full flex items-center justify-center text-emerald-400 mb-4 lg:mb-6 backdrop-blur-sm shadow-inner shadow-white/5 border border-white/10">
                      {stat.icon}
                   </div>
                   <h4 className="text-3xl lg:text-5xl font-extrabold tracking-tighter mb-1.5 lg:mb-2 tabular-nums">
                     {stat.value}
                   </h4>
                   <p className="text-neutral-400 font-medium tracking-wide text-[10px] sm:text-xs lg:text-sm uppercase">
                      {stat.label}
                   </p>
                </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
}
