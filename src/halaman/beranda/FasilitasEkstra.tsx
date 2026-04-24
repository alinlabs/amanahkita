import React, { useState, useRef } from 'react';
import { MonitorPlay, Trophy, LibraryBig, Languages, Activity, Dumbbell, CodeXml, Microscope } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utilitas/cn';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.5 } },
};

export default function FasilitasEkstra() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const facilities = [
    { name: "Lab Komputer Modern", icon: <MonitorPlay className="w-6 h-6" />, desc: "Standar ujian CBT nasional dengan spesifikasi." },
    { name: "Perpustakaan Digital", icon: <LibraryBig className="w-6 h-6" />, desc: "Ribuan literatur fisik dan e-book." },
    { name: "Lab Bahasa Audio-Visual", icon: <Languages className="w-6 h-6" />, desc: "Melatih public speaking efektif." },
    { name: "Gelanggang Olahraga", icon: <Dumbbell className="w-6 h-6" />, desc: "Area indoor dan semi-outdoor." },
  ];

  const exstrakurikuler = [
    "Tahfidz Al-Qur'an", "Pramuka", "Pencak Silat", "Hadrah", 
    "Karya Ilmiah", "Jurnalistik", "Robotik", "Qiro'ah"
  ];

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, offsetWidth } = scrollContainerRef.current;
      // We calculate index based on the center of the viewport
      const index = Math.round(scrollLeft / (offsetWidth * 0.8)); // 0.8 is roughly the width of each card 80vw + gap
      setActiveIndex(Math.min(Math.max(index, 0), facilities.length - 1));
    }
  };

  const scrollTo = (index: number) => {
    if (scrollContainerRef.current) {
      const { offsetWidth } = scrollContainerRef.current;
      scrollContainerRef.current.scrollTo({
        // Approximate width of 80vw + gap (this is a simple estimation)
        left: (offsetWidth * 0.8) * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-6 lg:px-8 bg-[#FAFAFA] relative border-t border-neutral-100">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20 text-balance">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-[10px] sm:text-xs mb-2 sm:mb-3 block">
            Pengembangan Potensi
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight mb-3 lg:mb-4">
            Menyelami Bakat & Minat
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-neutral-500 font-medium">
            Fasilitas representatif dan wadah eksplorasi yang dirancang khusus untuk menemukan versi terbaik dari setiap peserta didik.
          </p>
        </div>

        <div className="relative mb-16 lg:mb-20">
          <motion.div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-6 md:pb-0"
          >
            {facilities.map((fac, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className="w-[80vw] sm:w-[60vw] md:w-auto shrink-0 snap-center bg-white rounded-3xl p-6 lg:p-8 border border-neutral-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-neutral-50 border border-neutral-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-5 lg:mb-6 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {fac.icon}
                  </div>
                  <h4 className="text-base lg:text-lg font-bold text-neutral-900 mb-2 lg:mb-3">{fac.name}</h4>
                </div>
                <p className="text-[13px] lg:text-[15px] text-neutral-500 font-medium leading-relaxed">
                  {fac.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile Dot Navigation */}
          <div className="md:hidden flex justify-center items-center gap-2 mt-2">
            {facilities.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  activeIndex === idx ? "w-6 bg-emerald-600" : "w-1.5 bg-neutral-200"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Ekstrakurikuler Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-neutral-900 rounded-[2rem] lg:rounded-[2.5rem] p-6 sm:p-10 lg:p-16 border border-neutral-800 shadow-2xl relative overflow-hidden"
        >
           {/* Abstract gradients */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] lg:w-[800px] lg:h-[800px] bg-emerald-500/10 rounded-full blur-[80px] lg:blur-[120px] -mt-48 -mr-48 lg:-mt-96 lg:-mr-96 pointer-events-none"></div>

           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-24">
             <div className="lg:w-1/3 text-center lg:text-left">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center mb-5 lg:mb-6 mx-auto lg:mx-0">
                   <Activity className="w-5 h-5 lg:w-6 lg:h-6 text-emerald-400" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 lg:mb-4 tracking-tight">
                  Unit Bakat Menarik
                </h3>
                <p className="text-neutral-400 font-medium leading-relaxed text-sm lg:text-lg">
                  Lebih dari sekadar teori kelas, kami menuntun siswa mengukir prestasi melalui wadah ekstrakurikuler terarah.
                </p>
             </div>
             
             <div className="lg:w-2/3 w-full grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-4">
                {exstrakurikuler.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl lg:rounded-2xl p-3 lg:p-4 flex items-center justify-center text-center hover:bg-emerald-500 hover:border-emerald-400 transition-colors cursor-default group"
                  >
                    <span className="text-xs sm:text-[15px] font-semibold text-neutral-300 group-hover:text-white transition-colors">{item}</span>
                  </div>
                ))}
             </div>
             
           </div>
        </motion.div>

      </div>
    </section>
  );
}
