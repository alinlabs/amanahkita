import React from 'react';
import { Users, Lightbulb, Code2, Server, Cog, Rocket, ShieldCheck, Fingerprint } from 'lucide-react';
import { motion } from 'motion/react';

export default function InfoPengembang() {
  const developers = [
    {
      name: 'Alvareza H. Pratama',
      role: 'Ide & Frontend Developer',
      icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
      color: 'bg-amber-50 border-amber-200',
      iconBg: 'bg-amber-100',
      desc: 'Konseptor utama arsitektur UI/UX serta perekayasa frontend yang bertanggung jawab atas seluruh desain visual, transisi, animasi, dan pengalaman interaktif sistem.'
    },
    {
      name: 'M. Ziran',
      role: 'Backend & Hardware',
      icon: <Server className="w-8 h-8 text-blue-500" />,
      color: 'bg-blue-50 border-blue-200',
      iconBg: 'bg-blue-100',
      desc: 'Pengembang infrastruktur backend dan integrasi sistem perangkat keras (RFID/Absensi), memastikan pemrosesan data, keamanan, dan fungsionalitas mesin berjalan optimal.'
    }
  ];

  const functionalities = [
    { title: "Manajemen Presensi RFID", desc: "Digitalisasi rekap kehadiran secara realtime, efektif, dan terukur." },
    { title: "Portal Data Akademik", desc: "Sentralisasi pendataan siswa, mata pelajaran, dan jadwal kegiatan." },
    { title: "Ekspor Laporan Cerdas", desc: "Fleksibilitas backup data ke format PDF, SQL, Excel, dan format lain." },
    { title: "UI/UX Adaptif", desc: "Pengalaman desain yang konsisten baik di platform PC maupun seluler." },
  ];

  const slideUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        
        <motion.div 
          initial="hidden" animate="show" variants={slideUp}
          className="text-center mb-16"
        >
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 block">
            Meet the Makers (Hidden Page)
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight mb-4">
            Tim Pengembang Sistem
          </h1>
          <p className="text-neutral-500 font-medium max-w-2xl mx-auto text-lg leading-relaxed">
            Mengenal lebih dekat para kreator di balik aplikasi PORTAL AMANAH MTs Salafiyah.
          </p>
        </motion.div>

        {/* Developers Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {developers.map((dev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              className={`rounded-3xl p-8 border ${dev.color} flex flex-col items-center text-center`}
            >
              <div className={`w-20 h-20 rounded-[2rem] ${dev.iconBg} flex items-center justify-center mb-6 shadow-sm border border-black/5`}>
                {dev.icon}
              </div>
              <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight mb-2">
                {dev.name}
              </h2>
              <span className="px-3 py-1 bg-white rounded-full text-sm font-bold text-neutral-600 shadow-sm border border-neutral-100 mb-6 inline-flex uppercase">
                {dev.role}
              </span>
              <p className="text-[15px] font-medium text-neutral-600 leading-relaxed max-w-sm">
                {dev.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tujuan & Fungsionalitas */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-neutral-900 rounded-[2.5rem] p-8 lg:p-14 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[100px] -mt-48 -mr-48" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[80px] -mb-24 -ml-24" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
               <div className="p-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl">
                 <Rocket className="w-8 h-8 text-emerald-400" />
               </div>
               <div>
                  <h3 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Tujuan Sistem</h3>
                  <p className="text-neutral-400 font-medium text-sm mt-1">Platform Manajemen Edukasi Integratif</p>
               </div>
            </div>

            <p className="text-lg text-neutral-300 font-light leading-relaxed mb-12 max-w-3xl">
              PORTAL AMANAH dirancang secara eksklusif untuk mendigitalisasi operasional MTs Salafiyah. Tujuan utamanya adalah untuk menjembatani antara kebutuhan transparansi, keamanan data, serta kecepatan pengelolaan administratif sekolah melalui antarmuka cerdas.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
              {functionalities.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-white/5 border border-white/10 rounded-2xl">
                  <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-white mb-1.5">{item.title}</h4>
                    <p className="text-[14px] text-neutral-400 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
