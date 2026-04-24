import React, { useState, useEffect } from 'react';
import { Search, Clock, Users, UserCheck, CalendarDays, BookOpen, Import } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../utilitas/cn';
import DropdownEkspor from '../../utilitas/DropdownEkspor';
import { AbsenService } from '../../layanan/LayananAbsen';
import ModalImportData from '../../komponen/antarmuka/ModalImportData';

const formatTime = (timeStr: string | null) => {
  if (!timeStr) return '-';
  if (timeStr.includes('T')) {
    try {
      const d = new Date(timeStr);
      if (!isNaN(d.getTime())) {
        return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
      }
    } catch (e) {}
  }
  return timeStr;
};

export default function AbsensiAdmin() {
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState<'siswa' | 'guru'>('siswa');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [records, setRecords] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal Import State
  const [isImportOpen, setIsImportOpen] = useState(false);

  useEffect(() => {
    // We will parse localStorage if possible to see real updates from Teacher's dashboard
    // If not found in localStorage, fetch from public data.
    const getStorageData = async (key: string) => {
      const storageKey = `db_${key}`;
      const cached = localStorage.getItem(storageKey);
      if (cached) return JSON.parse(cached);
      try {
        const res = await fetch(`/data/${key}.json`);
        if(res.ok) return await res.json();
      } catch(e) {}
      return [];
    };

    const loadData = async () => {
      setLoading(true);
      try {
        await AbsenService.initializeDb();
        const [aRecords, aSessions, students, schedules, subjects, teachers, classes] = await Promise.all([
           getStorageData('data_kehadiran'),
           getStorageData('sesi_kehadiran'),
           getStorageData('siswa'),
           getStorageData('jadwal'),
           getStorageData('mata_pelajaran'),
           getStorageData('guru'),
           getStorageData('kelas')
        ]);

        // Filter sessions by date
        const todaysSessions = (aSessions || []).filter((s: any) => s.tanggal === selectedDate);
        
        // Map session data
        const mappedSessions = todaysSessions.map((s: any) => {
          const schedule = (schedules || []).find((sch: any) => sch.id === s.id_jadwal);
          const cls = (classes || []).find((c: any) => c.id === schedule?.id_kelas);
          const subject = (subjects || []).find((sub: any) => sub.id === schedule?.id_mapel);
          const teacher = (teachers || []).find((t: any) => t.id === subject?.id_guru);
          
          return {
             ...s,
             jadwalJam: schedule ? `${schedule.waktu_mulai} - ${schedule.waktu_selesai}` : '-',
             kelas: s.nama_kelas || cls?.nama || 'Unknown',
             mapel: s.nama_mapel || subject?.nama || 'Unknown',
             nama: s.is_pengganti ? 'Guru Pengganti' : (teacher?.nama || 'Unknown'),
             waktuBuka: s.waktu_dibuka,
             waktuTutup: s.waktu_ditutup,
             status_label: s.status === 'CLOSED' ? 'SELESAI' : 'AKTIF'
          };
        });

        setSessions(mappedSessions);

        // Map records
        const allMappedRecords = [];
        for (const r of (aRecords || [])) {
           const sesName = mappedSessions.find((s: any) => s.id === r.id_sesi);
           if (!sesName) continue; // Skip if session not today
           
           const std = (students || []).find((st: any) => st.id === r.id_siswa);
           allMappedRecords.push({
             ...r,
             nama: std?.name || 'Unknown',
             kelas: sesName.kelas,
             mapel: sesName.mapel,
             guru: sesName.nama,
             waktuIn: r.waktu_masuk,
             waktuOut: r.waktu_keluar,
             metodeIn: r.metode_masuk,
             metodeOut: r.metode_keluar,
             status_label: r.status === 'HADIR' && sesName.status === 'CLOSED' ? 'SELESAI' :
                           r.status === 'HADIR' && sesName.status === 'OPEN' ? 'KELAS AKTIF' :
                           r.status === 'BELUM_ABSEN' ? 'TIDAK HADIR' : r.status
           });
        }
        setRecords(allMappedRecords);

      } catch(e) {
         console.error(e);
      } finally {
         setLoading(false);
      }
    };
    
    loadData();
  }, [selectedDate]);

  const handleImportData = (importedData: any[]) => {
    if (activeTab === 'siswa') {
      const enriched = importedData.map((r: any) => ({
        ...r,
        id: r.id || Math.random().toString(36).substr(2, 9),
        nama: r.nama || 'Siswa Import',
        kelas: r.kelas || 'X',
        mapel: r.mapel || 'Mapel Import'
      }));
      setRecords(prev => [...enriched, ...prev]);
    } else {
      const enriched = importedData.map((s: any) => ({
        ...s,
        id: s.id || Math.random().toString(36).substr(2, 9),
        nama: s.nama || 'Guru Import',
        kelas: s.kelas || 'X',
        mapel: s.mapel || 'Mapel Import'
      }));
      setSessions(prev => [...enriched, ...prev]);
    }
  };

  const filteredAbsensi = records.filter(item => {
     if(!searchQuery) return true;
     const q = searchQuery.toLowerCase();
     return item.nama?.toLowerCase().includes(q) || item.kelas?.toLowerCase().includes(q) || item.id?.toLowerCase().includes(q);
  });

  const filteredSesi = sessions.filter(item => {
     if(!searchQuery) return true;
     const q = searchQuery.toLowerCase();
     return item.nama?.toLowerCase().includes(q) || item.mapel?.toLowerCase().includes(q) || item.kelas?.toLowerCase().includes(q);
  });

  const exportSiswaColumns = [
    { header: 'Nama Siswa', key: 'nama' },
    { header: 'Kelas', key: 'kelas' },
    { header: 'Mata Pelajaran', key: 'mapel' },
    { header: 'Masuk', key: 'waktuIn' },
    { header: 'Keluar', key: 'waktuOut' },
    { header: 'Status', key: 'status_label' }
  ];

  const exportGuruColumns = [
    { header: 'Nama Guru', key: 'nama' },
    { header: 'Kelas', key: 'kelas' },
    { header: 'Mata Pelajaran', key: 'mapel' },
    { header: 'Waktu Buka', key: 'waktuBuka' },
    { header: 'Waktu Tutup', key: 'waktuTutup' },
    { header: 'Jadwal Asli', key: 'jadwalJam' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Rekap Kehadiran & Sesi</h1>
          <p className="text-neutral-500 mt-1 max-w-2xl font-medium">Pantau log absensi siswa dan riwayat pembukaan sesi kelas oleh guru.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => setIsImportOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-neutral-200 hover:border-emerald-500 hover:text-emerald-600 text-neutral-700 text-sm font-bold rounded-xl shadow-sm transition-all"
          >
            <Import className="w-4 h-4" /> Import Data
          </button>
          {activeTab === 'siswa' ? (
             <DropdownEkspor data={filteredAbsensi} filename={`Laporan_Absensi_Siswa_${selectedDate}`} columns={exportSiswaColumns} title={`Laporan Absensi Siswa - ${selectedDate}`} />
          ) : (
             <DropdownEkspor data={filteredSesi} filename={`Laporan_Sesi_Guru_${selectedDate}`} columns={exportGuruColumns} title={`Laporan Sesi Guru - ${selectedDate}`} />
          )}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="flex bg-neutral-100/60 p-1.5 rounded-2xl border border-neutral-200/50 mb-8 w-fit shadow-inner"
      >
        <button 
          onClick={() => setActiveTab('siswa')}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all relative",
            activeTab === 'siswa' ? "bg-white text-emerald-700 shadow-[0_2px_8px_rgb(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700"
          )}
        >
          {activeTab === 'siswa' && <motion.div layoutId="activeTabAdmin" className="absolute inset-0 bg-white rounded-xl shadow-sm border border-neutral-200/50" />}
          <span className="relative z-10 flex items-center gap-2"><Users className="w-4 h-4" /> Absensi Siswa</span>
        </button>
        <button 
          onClick={() => setActiveTab('guru')}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all relative",
            activeTab === 'guru' ? "bg-white text-emerald-700 shadow-[0_2px_8px_rgb(0,0,0,0.06)]" : "text-slate-500 hover:text-slate-700"
          )}
        >
          {activeTab === 'guru' && <motion.div layoutId="activeTabAdmin" className="absolute inset-0 bg-white rounded-xl shadow-sm border border-neutral-200/50" />}
          <span className="relative z-10 flex items-center gap-2"><UserCheck className="w-4 h-4" /> Log Sesi Mengajar</span>
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        key={activeTab}
        className="bg-white rounded-3xl border border-neutral-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden min-h-[60vh] flex flex-col"
      >
        <div className="p-5 border-b border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-4 bg-white">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'siswa' ? "Cari NISN, Nama, atau Kelas..." : "Cari Nama Guru, Mapel..."}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200/60 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto bg-slate-50 border border-slate-200/60 rounded-xl px-5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
             <CalendarDays className="w-4 h-4 text-emerald-600 shrink-0" />
             <input 
               type="date" 
               className="w-full md:w-auto bg-transparent border-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-0 cursor-pointer" 
               value={selectedDate} 
               onChange={(e) => setSelectedDate(e.target.value)}
             />
          </div>
        </div>
        
        <div className="overflow-x-auto w-full flex-1">
          {activeTab === 'siswa' ? (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-5 uppercase tracking-widest">Siswa & Kelas</th>
                  <th className="px-6 py-5 uppercase tracking-widest min-w-[200px]">Mapel & Guru</th>
                  <th className="px-6 py-5 uppercase tracking-widest w-40 text-center">In (Masuk)</th>
                  <th className="px-6 py-5 uppercase tracking-widest w-40 text-center">Out (Keluar)</th>
                  <th className="px-6 py-5 uppercase tracking-widest text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100/80">
                {loading ? (
                   <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-medium animate-pulse">Memuat data absensi...</td></tr>
                ) : filteredAbsensi.length > 0 ? filteredAbsensi.map((a, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-5">
                       <span className="font-bold text-slate-800 text-base">{a.nama}</span>
                       <div className="flex items-center gap-2 mt-1">
                          <span className="font-extrabold tracking-wider text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200 text-[10px]">
                            {a.kelas}
                          </span>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="font-bold text-slate-800">{a.mapel}</div>
                       <div className="text-xs font-semibold text-slate-500 mt-0.5">{a.guru}</div>
                    </td>
                    <td className="px-6 py-5 text-center">
                       {a.waktuIn ? (
                          <div className="inline-flex flex-col items-center justify-center p-2 rounded-xl bg-emerald-50/80 border border-emerald-100/80 w-full max-w-[120px]">
                             <span className="font-bold text-emerald-900 text-lg leading-tight tracking-tight">
                              {formatTime(a.waktuIn)}
                             </span>
                             <span className="text-[9px] uppercase tracking-widest font-bold text-emerald-600 mt-0.5 opacity-80">{a.metodeIn}</span>
                          </div>
                       ) : (
                          <span className="text-xs text-slate-400 font-medium italic">-</span>
                       )}
                    </td>
                    <td className="px-6 py-5 text-center">
                       {a.waktuOut ? (
                         <div className="inline-flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-200 w-full max-w-[120px]">
                            <span className="font-bold text-slate-800 text-lg leading-tight tracking-tight">
                              {formatTime(a.waktuOut)}
                            </span>
                            <span className="text-[9px] uppercase tracking-widest font-bold text-slate-500 mt-0.5 opacity-80">{a.metodeOut}</span>
                         </div>
                       ) : a.status === 'HADIR' ? (
                         <span className="text-[10px] font-bold text-blue-600 animate-pulse bg-blue-50 px-2.5 py-1.5 rounded border border-blue-100 inline-block">
                           SEDANG KELAS
                         </span>
                       ) : (
                         <span className="text-xs text-slate-400 font-medium italic">-</span>
                       )}
                    </td>
                    <td className="px-6 py-5 text-right">
                       <span className={cn(
                         "inline-flex font-extrabold text-[11px] uppercase tracking-widest px-3 py-1.5 rounded-lg border",
                         a.status_label === 'SELESAI' ? "text-emerald-700 bg-emerald-50 border-emerald-200/60" :
                         a.status_label === 'KELAS AKTIF' ? "text-blue-700 bg-blue-50 border-blue-200/60" :
                         a.status_label === 'HADIR' ? "text-emerald-700 bg-emerald-50 border-emerald-200/60" :
                         "text-rose-700 bg-rose-50 border-rose-200/60"
                       )}>
                         {a.status_label}
                       </span>
                    </td>
                  </tr>
                )) : (
                   <tr>
                     <td colSpan={5} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                           <BookOpen className="w-12 h-12 text-slate-200 mb-3" />
                           <p className="font-bold text-slate-500">Tidak ada data absensi pada tanggal ini.</p>
                        </div>
                     </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-5 uppercase tracking-widest min-w-[200px]">Guru & Kelas</th>
                  <th className="px-6 py-5 uppercase tracking-widest text-center w-32">Jadwal Kelas</th>
                  <th className="px-6 py-5 uppercase tracking-widest align-middle text-center" colSpan={2}>Waktu Sesi Kelas</th>
                  <th className="px-6 py-5 uppercase tracking-widest">Status & Info</th>
                </tr>
                <tr className="bg-slate-50/40 text-[10px] uppercase font-semibold tracking-widest text-slate-400 border-t border-slate-100 border-b">
                   <th></th>
                   <th></th>
                   <th className="px-6 py-3 text-center bg-white border-r border-slate-100">Buka</th>
                   <th className="px-6 py-3 text-center bg-white">Tutup</th>
                   <th></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100/80">
                {loading ? (
                   <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-medium animate-pulse">Memuat log sesi...</td></tr>
                ) : filteredSesi.length > 0 ? filteredSesi.map((s, idx) => {
                  return (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-5">
                       <span className="font-bold text-slate-800 text-base">{s.nama}</span>
                       <div className="flex items-center gap-2 mt-1">
                          <span className="font-extrabold tracking-wider text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200/60 text-[10px]">
                            {s.kelas}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">{s.mapel}</span>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <div className="inline-flex items-center gap-1.5 font-bold text-slate-700 bg-slate-50 border border-slate-200/50 px-3 py-1.5 rounded-lg whitespace-nowrap font-mono text-xs">
                         <Clock className="w-3.5 h-3.5 text-slate-400" />
                         {s.jadwalJam}
                       </div>
                    </td>
                    <td className="px-6 py-5 text-center border-l bg-slate-50/20 border-slate-100/50">
                      {s.waktuBuka ? (
                         <span className="font-bold text-lg text-emerald-700 tracking-tight block font-mono">
                            {formatTime(s.waktuBuka).replace(' WIB', '')}
                         </span>
                      ) : (
                         <span className="text-[10px] uppercase tracking-widest text-rose-500 font-bold bg-rose-50 px-2 py-1 rounded inline-block">Belum Masuk</span>
                      )}
                    </td>
                    <td className="px-6 py-5 text-center border-r bg-slate-50/20 border-slate-100/50">
                      {s.waktuTutup ? (
                         <span className="font-bold text-lg text-slate-700 tracking-tight block font-mono">
                            {formatTime(s.waktuTutup).replace(' WIB', '')}
                         </span>
                      ) : s.waktuBuka ? (
                         <span className="text-[10px] uppercase tracking-widest font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-1 rounded-md inline-block animate-pulse">Berlangsung</span>
                      ) : (
                         <span className="text-xs text-slate-400 font-medium italic">-</span>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1.5">
                          <span className={cn(
                            "inline-flex w-fit font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg border",
                            s.status_label === 'SELESAI' ? "text-emerald-700 bg-emerald-50 border-emerald-200/60" :
                            s.status_label === 'AKTIF' ? "text-blue-700 bg-blue-50 border-blue-200/60" :
                            "text-slate-500 bg-slate-100 border-slate-200/50"
                          )}>
                            {s.status_label === 'SELESAI' ? 'HADIR & SELESAI' : s.status_label === 'AKTIF' ? 'SEDANG MENGAJAR' : 'BELUM MULAI'}
                          </span>
                      </div>
                    </td>
                  </tr>
                )}) : (
                   <tr>
                     <td colSpan={5} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                           <BookOpen className="w-12 h-12 text-slate-200 mb-3" />
                           <p className="font-bold text-slate-500">Tidak ada sesi kelas hari ini.</p>
                        </div>
                     </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      <ModalImportData
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImportData}
        columnsMapping={activeTab === 'siswa' ? exportSiswaColumns : exportGuruColumns}
      />
    </div>
  );
}
