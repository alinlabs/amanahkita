import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Clock, ArrowRight, Calendar, Bell, ChevronRight, CheckCircle2, TrendingUp, Presentation, AlertCircle } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { cn } from '../../utilitas/cn';

export default function DasborGuru() {
  const [currentJadwal, setCurrentJadwal] = useState<any>(null);
  const [upcomingJadwal, setUpcomingJadwal] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Stats
  const [attendanceRate, setAttendanceRate] = useState(0);
  const [attentionCount, setAttentionCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
       try {
          const getStorage = async (key: string) => {
             const cached = localStorage.getItem(`db_${key}`);
             if (cached) return JSON.parse(cached);
             try {
               const res = await fetch(`/data/${key}.json`);
               if (res.ok) return await res.json();
             } catch(e) {}
             return [];
          };

          const [schedules, subjects, classes, teachers, records, sessions] = await Promise.all([
             getStorage('jadwal'),
             getStorage('mata_pelajaran'),
             getStorage('kelas'),
             getStorage('guru'),
             getStorage('data_kehadiran'),
             getStorage('sesi_kehadiran')
          ]);

          const me = teachers[0]; // Assuming Teacher 1
          if (!me) return;

          const todayIndex = new Date().getDay(); // 0 is Sunday
          
          const mySubjects = subjects.filter((s:any) => s.id_guru === me.id);
          const mySubjectIds = mySubjects.map((s:any) => s.id);

          const mySchedulesToday = schedules.filter((s:any) => 
               mySubjectIds.includes(s.id_mapel) && s.hari === todayIndex
          ).sort((a:any, b:any) => a.waktu_mulai.localeCompare(b.waktu_mulai));

          let activeSchedule = null;
          let nextSchedules = [];

          // Find current time string (HH:MM) to compare
          const nowInfo = new Date();
          const nowStr = `${nowInfo.getHours().toString().padStart(2, '0')}:${nowInfo.getMinutes().toString().padStart(2, '0')}`;

          for (const sh of mySchedulesToday) {
             const subj = mySubjects.find((s:any) => s.id === sh.id_mapel);
             const cls = classes.find((c:any) => c.id === sh.id_kelas);
             const mData = {
                mapel: subj?.nama || 'Unknown',
                kelas: cls?.nama || 'Unknown',
                waktu: `${sh.waktu_mulai} - ${sh.waktu_selesai}`,
                ruang: 'R. ' + (Math.floor(Math.random() * 10) + 1).toString().padStart(2, '0') // dummy ruang
             };

             if (sh.waktu_mulai <= nowStr && sh.waktu_selesai >= nowStr) {
                activeSchedule = mData;
             } else if (sh.waktu_mulai > nowStr) {
                nextSchedules.push(mData);
             }
          }

          // Fallback if none active perfectly
          if (!activeSchedule && mySchedulesToday.length > 0) {
             const subj = mySubjects.find((s:any) => s.id === mySchedulesToday[0].id_mapel);
             const cls = classes.find((c:any) => c.id === mySchedulesToday[0].id_kelas);
             activeSchedule = {
                 mapel: subj?.nama || 'Unknown',
                 kelas: cls?.nama || 'Unknown',
                 waktu: `${mySchedulesToday[0].waktu_mulai} - ${mySchedulesToday[0].waktu_selesai}`,
                 ruang: 'R. 01'
             };
             // Remove first from next if it was there
             if(nextSchedules.length > 0 && nextSchedules[0].waktu === activeSchedule.waktu) {
                nextSchedules.shift();
             }
          }

          setCurrentJadwal(activeSchedule);
          setUpcomingJadwal(nextSchedules.slice(0, 2));

          // Calculate some stats based on logs of my classes
          const mySessions = sessions.filter((s:any) => s.date === new Date().toISOString().split('T')[0] && mySubjectIds.includes(schedules.find((sch:any)=>sch.id===s.id_jadwal)?.id_mapel));
          const mySessionIds = mySessions.map((s:any) => s.id);
          const myRecords = records.filter((r:any) => mySessionIds.includes(r.id_sesi));

          const hadirCount = myRecords.filter((r:any) => r.status === 'HADIR').length;
          const attnCount = myRecords.filter((r:any) => r.status === 'SAKIT' || r.status === 'ALPHA' || r.status === 'IZIN').length;
          setAttentionCount(attnCount);

          if (myRecords.length > 0) {
             setAttendanceRate(Math.round((hadirCount / myRecords.length) * 100));
          } else {
             setAttendanceRate(100);
          }

       } catch (e) {
         console.error(e);
       } finally {
         setLoading(false);
       }
    };
    fetchData();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 font-sans">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border border-emerald-100">
            <Calendar className="w-3.5 h-3.5" /> Semester Ganjil 2026/2027
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight">Dasbor Guru</h1>
          <p className="text-neutral-500 font-medium mt-1">Ahlan wa sahlan, <span className="text-neutral-900 font-bold">Ust. Ahmad Zainudin.</span></p>
        </div>
        <div className="flex items-center gap-3">
           <button className="relative p-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-600 hover:bg-neutral-50 transition-colors shadow-sm">
             <Bell className="w-5 h-5" />
             <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
           </button>
           <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-white border border-neutral-200 rounded-xl shadow-sm">
             <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-sm">
               AZ
             </div>
             <div className="text-sm font-bold text-neutral-900">NIP. 19820304</div>
           </div>
        </div>
      </motion.div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Main Hero Card - Current Class (Spans 8 columns on large screens) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="col-span-1 md:col-span-12 lg:col-span-8 bg-gradient-to-br from-emerald-600 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white shadow-[0_20px_40px_rgb(52,211,153,0.15)] relative overflow-hidden group"
        >
          {/* Abstract Backgrounds */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-emerald-500/30 blur-[80px] rounded-full pointer-events-none group-hover:bg-emerald-400/40 transition-colors duration-700" />
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-x-1/4 translate-y-1/4 group-hover:scale-105 transition-transform duration-700">
            <BookOpen className="w-96 h-96" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-wide border border-white/10 mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                SEDANG BERLANGSUNG
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight leading-tight">
                 {loading ? <span className="animate-pulse bg-white/20 h-10 w-64 rounded block"></span> : currentJadwal ? currentJadwal.mapel : 'Tidak ada sesi aktif'}
              </h2>
              {currentJadwal && (
                <div className="flex flex-wrap items-center gap-4 text-emerald-100 font-medium text-sm sm:text-base">
                  <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg"><Users className="w-4 h-4 text-emerald-400" /> Kelas {currentJadwal.kelas}</span>
                  <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg"><Clock className="w-4 h-4 text-emerald-400" /> {currentJadwal.waktu}</span>
                </div>
              )}
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-emerald-100/80 text-sm font-medium">
                Sistem absensi RFID {currentJadwal ? 'siap diaktifkan' : 'menunggu sesi.'}
              </div>
              {currentJadwal ? (
                 <Link 
                   to="/dash/guru/absen" 
                   className="inline-flex items-center justify-center gap-2 bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3.5 rounded-2xl font-extrabold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-black/10 group/btn"
                 >
                   Buka Sesi Kelas <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                 </Link>
              ) : (
                 <button disabled className="inline-flex items-center justify-center gap-2 bg-white/50 text-emerald-900/50 px-6 py-3.5 rounded-2xl font-extrabold cursor-not-allowed">
                   Jadwal Kosong
                 </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quick Stats Grid (Spans 4 columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-1 md:col-span-12 lg:col-span-4 grid grid-cols-2 gap-4 lg:grid-cols-1"
        >
          {/* Stat 1 */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
             <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
               <TrendingUp className="w-6 h-6" />
             </div>
             <h3 className="text-3xl font-black text-slate-800 tracking-tight">{loading ? '-' : attendanceRate}%</h3>
             <p className="text-sm font-bold text-slate-500 mt-1">Rata-rata Kehadiran Kelas Anda</p>
          </div>
          {/* Stat 2 */}
          <div className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
             <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 relative z-10 transition-transform group-hover:scale-110">
               <AlertCircle className="w-6 h-6" />
             </div>
             <h3 className="text-3xl font-black text-slate-800 tracking-tight relative z-10">{loading ? '-' : attentionCount}</h3>
             <p className="text-sm font-bold text-slate-500 mt-1 relative z-10">Siswa Butuh Perhatian (Alfa/Sakit)</p>
             <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-50 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-100/50 transition-colors" />
          </div>
        </motion.div>

        {/* Upcoming Schedule (Full width) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="col-span-1 md:col-span-12 bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
              <Presentation className="w-6 h-6 text-emerald-600" /> Jadwal Mengajar Info
            </h3>
            <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1">
              Lihat Semua <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
             {loading ? (
                <div className="col-span-2 text-center py-6 text-slate-400 font-medium animate-pulse">Memuat jadwal...</div>
             ) : upcomingJadwal.length > 0 ? upcomingJadwal.map((jadwal, idx) => (
                <div key={idx} className="group flex items-start sm:items-center gap-4 p-4 border border-neutral-100 rounded-2xl bg-slate-50 hover:bg-white hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100/50 transition-all cursor-pointer">
                  <div className="w-12 h-12 bg-white rounded-xl border border-neutral-200 flex flex-col items-center justify-center shrink-0 shadow-sm group-hover:border-emerald-200 group-hover:text-emerald-600 transition-colors box-border">
                    <span className="text-[10px] font-bold text-slate-400 leading-none">R.</span>
                    <span className="text-lg font-black leading-none text-slate-700 group-hover:text-emerald-600">{jadwal.ruang.replace('R. ', '')}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{jadwal.mapel}</h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                      <span className="text-xs font-bold px-2 py-0.5 bg-slate-200/60 text-slate-600 rounded-md">Kelas {jadwal.kelas}</span>
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 font-mono"><Clock className="w-3.5 h-3.5" /> {jadwal.waktu}</span>
                    </div>
                  </div>
                  <div className="hidden sm:flex shrink-0">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
             )) : (
                <div className="col-span-2 text-center py-6 text-slate-400 font-medium">Bebas jadwal mengajar berikutnya hari ini.</div>
             )}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

