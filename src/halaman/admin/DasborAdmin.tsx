import React, { useState, useEffect } from 'react';
import { Users, Fingerprint, Map, AlertOctagon, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import DropdownEkspor from '../../utilitas/DropdownEkspor';

export default function DasborAdmin() {
  const [statsData, setStatsData] = useState({
    totalSiswa: 0,
    totalMapel: 0,
    hadirCount: 0,
    alfaCount: 0,
    hadirPercentage: 0
  });
  const [recentLogs, setRecentLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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

        const [students, subjects, records, sessions, classes] = await Promise.all([
          getStorage('siswa'),
          getStorage('mata_pelajaran'),
          getStorage('data_kehadiran'),
          getStorage('sesi_kehadiran'),
          getStorage('kelas')
        ]);

        const today = new Date().toISOString().split('T')[0];
        
        // Find today's records
        const todaySessions = sessions.filter((s: any) => s.date === today);
        const sessionIds = todaySessions.map((s: any) => s.id);
        const todayRecords = records.filter((r: any) => sessionIds.includes(r.id_sesi));

        const hadirCount = todayRecords.filter((r: any) => r.status === 'HADIR').length;
        const totalTodayRecords = todayRecords.length || 1; // avoid division by zero
        const hadirPercentage = todayRecords.length > 0 ? Math.round((hadirCount / totalTodayRecords) * 100) : 0;
        const alfaCount = todayRecords.filter((r: any) => r.status === 'ALPHA' || r.status === 'BELUM_ABSEN').length; // Treating BELUM_ABSEN as alfa if session closed, else just absent so far

        setStatsData({
          totalSiswa: students.length,
          totalMapel: subjects.length,
          hadirCount,
          alfaCount,
          hadirPercentage
        });

        // Map recent logs
        const sortedRecords = [...todayRecords].filter(r => r.waktu_masuk).sort((a, b) => b.waktu_masuk.localeCompare(a.waktu_masuk));
        const mappedLogs = sortedRecords.map(r => {
           const student = students.find((s: any) => s.id === r.id_siswa);
           const session = todaySessions.find((s: any) => s.id === r.id_sesi);
           const mClass = classes.find((c: any) => session?.nama_kelas === c.nama || session?.id_jadwal.includes(c.id)); 
           
           return {
             name: student?.nama || 'Unknown',
             class: session?.nama_kelas || mClass?.name || 'Unknown',
             mapel: session?.nama_mapel || 'Unknown',
             time: r.waktu_masuk,
             status: r.status === 'HADIR' ? 'Hadir' : r.status
           };
        });

        setRecentLogs(mappedLogs);

      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { title: 'Total Siswa Aktif', value: statsData.totalSiswa.toString(), icon: <Users className="w-6 h-6 text-indigo-600" />, bgColor: 'bg-indigo-50', trend: 'Siswa Terdaftar' },
    { title: 'Persentase Kehadiran (Hari ini)', value: `${statsData.hadirPercentage}%`, icon: <Fingerprint className="w-6 h-6 text-emerald-600" />, bgColor: 'bg-emerald-50', trend: `${statsData.hadirCount} siswa hadir` },
    { title: 'Alfa / Bolos (Hari Ini)', value: statsData.alfaCount.toString(), icon: <AlertOctagon className="w-6 h-6 text-rose-600" />, bgColor: 'bg-rose-50', trend: 'Butuh Perhatian' },
    { title: 'Total Mapel', value: statsData.totalMapel.toString(), icon: <Map className="w-6 h-6 text-amber-600" />, bgColor: 'bg-amber-50', trend: 'Sesuai Kurikulum' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 15 } }
  };

  const exportLogColumns = [
    { header: 'Nama Siswa', key: 'nama' },
    { header: 'Kelas', key: 'class' },
    { header: 'Mata Pelajaran', key: 'mapel' },
    { header: 'Waktu Masuk', key: 'time' },
    { header: 'Status', key: 'status' },
  ];

  return (
    <div className="w-full justify-center pb-12 font-sans">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">Ikhtisar Admin</h1>
            <p className="text-neutral-500 mt-1 font-medium">Selamat datang! Ini adalah statistik sekolah hari ini.</p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <DropdownEkspor 
              data={recentLogs} 
              filename={`Laporan_Log_Kehadiran_Harian_${new Date().toISOString().split('T')[0]}`} 
              columns={exportLogColumns}
              title="Laporan Log Kehadiran Harian Lengkap" 
            />
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mb-8 lg:mb-12"
        >
           {stats.map((stat, i) => (
             <motion.div 
               variants={itemVariants}
               key={i} 
               className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
             >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                    {stat.icon}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-neutral-500 bg-neutral-100 px-2 py-1 rounded-md">
                    <TrendingUp className="w-3 h-3" /> {stat.trend}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-800 tracking-tight leading-none mb-1.5 flex items-baseline gap-1">
                     {loading ? <span className="animate-pulse bg-slate-200 h-8 w-16 rounded block"></span> : stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
                </div>
             </motion.div>
           ))}
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="xl:col-span-2 bg-white rounded-3xl border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8"
          >
            <div className="flex justify-between items-center mb-6 sm:mb-8">
              <h2 className="text-lg font-bold text-slate-800">Grafik Kehadiran Mingguan</h2>
              <select className="bg-slate-50 border border-slate-200 text-slate-600 text-sm font-semibold rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-sm cursor-pointer">
                <option>Minggu Ini</option>
                <option>Minggu Lalu</option>
              </select>
            </div>
            
            <div className="h-64 sm:h-80 w-full bg-slate-50 border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-slate-400">
               {/* Placeholder for real charts */}
               <Map className="w-8 h-8 mb-2 opacity-50" />
               <p className="text-sm font-medium italic">Integrasi Recharts / Chart.js di sini</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-6 sm:mb-8">
              <h2 className="text-lg font-bold text-slate-800">Log Tap RFID Terbaru</h2>
              <button onClick={() => {}} className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold transition-colors">Lihat Semua</button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
               {loading ? (
                  <p className="text-center text-slate-400 text-sm py-10 animate-pulse">Memuat log aktivitas...</p>
               ) : recentLogs.length > 0 ? recentLogs.slice(0, 5).map((log, i) => (
                 <div key={i} className="flex items-center gap-4 group">
                    <div className={`w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center shrink-0 border border-emerald-100`}>
                      <Fingerprint className={`w-5 h-5 text-emerald-600`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate group-hover:text-emerald-700 transition-colors">{log.name}</p>
                      <p className="text-[11px] text-slate-500 font-semibold tracking-wide">{log.class} - {log.mapel}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-slate-800 font-mono">{log.time}</p>
                      <p className={`text-[10px] items-center gap-1 font-bold uppercase tracking-wider text-emerald-600 mt-0.5`}>
                        {log.status}
                      </p>
                    </div>
                 </div>
               )) : (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                    <Fingerprint className="w-8 h-8 mb-2 opacity-50" />
                    <p className="text-sm">Belum ada aktivitas hari ini.</p>
                  </div>
               )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
