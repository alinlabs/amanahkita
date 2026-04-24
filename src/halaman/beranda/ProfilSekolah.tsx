import React, { useState, useRef } from 'react';
import { Target, Heart, Compass, Star, ArrowRight, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utilitas/cn';

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 20 } },
  viewport: { once: true, margin: "-100px" }
};

export default function ProfilSekolah() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, offsetWidth } = scrollContainerRef.current;
      const index = Math.round(scrollLeft / offsetWidth);
      setActiveIndex(index);
    }
  };

  const scrollTo = (index: number) => {
    if (scrollContainerRef.current) {
      const { offsetWidth } = scrollContainerRef.current;
      scrollContainerRef.current.scrollTo({
        left: offsetWidth * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-16 sm:py-24 lg:py-32 px-6 lg:px-8 bg-white relative" id="profil">
      <div className="max-w-7xl mx-auto">
        
        <motion.div 
          initial="hidden"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={slideUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-24"
        >
          <div className="max-w-2xl">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-emerald-600 mb-3 sm:mb-4 block">
              Nilai Inti Kami
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight leading-[1.1]">
              Menyelaraskan Ilmu Dunia <br className="hidden sm:block"/> & Akhirat
            </h2>
          </div>
          <p className="text-base sm:text-lg text-neutral-500 font-medium max-w-md">
            Mencetak generasi yang cerdas secara intelektual, tangguh secara teknologi, dan berakhlakul karimah.
          </p>
        </motion.div>

        {/* Bento Grid Layout (Desktop) / Slider (Mobile) */}
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex md:grid md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 no-scrollbar [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-6 md:pb-0"
          >
            
            {/* Kepala Sekolah Card */}
            <motion.div 
              initial="hidden"
              whileInView="whileInView"
              viewport={{ once: true }}
              variants={slideUp}
              className="w-[85vw] sm:w-[60vw] md:w-auto shrink-0 snap-center md:col-span-1 md:row-span-2 bg-neutral-50 rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-10 border border-neutral-100 flex flex-col justify-between group overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 -mr-8 -mt-8 text-neutral-200 opacity-50 group-hover:scale-110 transition-transform duration-700">
                 <Quote className="w-32 h-32 lg:w-48 lg:h-48" />
              </div>
              
              <div className="relative z-10 mb-6 lg:mb-8">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden mb-4 lg:mb-6 border-4 border-white shadow-sm bg-neutral-100 flex items-center justify-center">
                  <img 
                    src="https://placehold.co/256x256?text=gambar" 
                    alt="Kepala Sekolah" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-neutral-900 leading-tight">Dr. K.H. Ahmad Syauqi, M.Pd.</h3>
                <p className="text-emerald-600 text-[10px] lg:text-xs font-bold uppercase tracking-wider mt-1.5 lg:mt-2">Kepala MTs Salafiyah</p>
              </div>
              
              <div className="relative z-10">
                <p className="text-neutral-600 font-medium italic leading-relaxed text-sm lg:text-[15px]">
                  "Pendidikan sejati bukan membebani memori, tapi menyalakan nurani dan mengasah kepedulian sosial—mempersiapkan pemimpin dengan hati dan teknologi."
                </p>
              </div>
            </motion.div>

            {/* Visi */}
            <motion.div 
              initial="hidden"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideUp}
              className="w-[85vw] sm:w-[60vw] md:w-auto shrink-0 snap-center md:col-span-2 md:row-span-1 bg-emerald-900 rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 text-white relative overflow-hidden"
            >
              <div className="absolute bottom-0 right-0 w-48 h-48 lg:w-64 lg:h-64 bg-emerald-800/50 rounded-full blur-2xl lg:blur-3xl -mb-10 -mr-10"></div>
              <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/10 rounded-xl lg:rounded-2xl flex items-center justify-center mb-6 lg:mb-8 backdrop-blur-sm border border-white/20">
                <Compass className="w-6 h-6 lg:w-7 lg:h-7 text-emerald-300" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4">Visi Kami</h3>
              <p className="text-emerald-50 text-lg sm:text-xl md:text-2xl font-light leading-relaxed max-w-2xl">
                "Menjadi lembaga pendidikan menengah pertama yang unggul dalam Imtaq dan Iptek, berhaluan Ahlussunnah wal Jama'ah menuju insan kamil."
              </p>
            </motion.div>

            {/* Misi */}
            <motion.div 
              initial="hidden"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideUp}
              className="w-[85vw] sm:w-[60vw] md:w-auto shrink-0 snap-center md:col-span-2 md:row-span-1 bg-white rounded-[2rem] lg:rounded-[2.5rem] p-6 lg:p-12 border border-neutral-100 shadow-xl shadow-neutral-100/50 flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 lg:gap-4 mb-6 lg:mb-8">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-neutral-50 rounded-xl flex items-center justify-center border border-neutral-100 shrink-0">
                  <Target className="w-5 h-5 lg:w-6 lg:h-6 text-neutral-900" />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-neutral-900">Misi Utama</h3>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4 lg:gap-x-8 lg:gap-y-6">
                {[
                  "Pengamalan ajaran Islam Ahlussunnah wal Jama'ah dalam kehidupan nyata.",
                  "Iklim akademik kompetitif berbasis literasi digital dan teknologi informasi.",
                  "Pembekalan kecakapan hidup (life skill) untuk mencetak jiwa mandiri.",
                  "Pengembangan akhlak spiritual sebagai fondasi karakter kokoh."
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 lg:gap-4">
                    <Star className="w-4 h-4 lg:w-5 lg:h-5 fill-emerald-500 text-emerald-500 shrink-0 mt-1" />
                    <span className="text-neutral-600 font-medium text-sm lg:text-[15px] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Mobile Dot Navigation */}
          <div className="md:hidden flex justify-center items-center gap-2 mt-2">
            {[0, 1, 2].map((idx) => (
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

      </div>
    </section>
  );
}
