import React, { useState, useEffect } from 'react';
import { Fingerprint, CheckCircle2, Circle, PlayCircle, Square, Clock, Lock, Unlock, ShieldAlert, ArrowLeft, MoreVertical, X } from 'lucide-react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utilitas/cn';
import DropdownEkspor from '../../utilitas/DropdownEkspor';
import { AbsenService, AttendanceSession, AttendanceRecord } from '../../layanan/LayananAbsen';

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

export default function CekAbsenKelas() {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<AttendanceSession | null>(null);
  const [records, setRecords] = useState<(AttendanceRecord & { namaSiswa: string, nisnSiswa: string })[]>([]);
  const [isSesiPengganti, setIsSesiPengganti] = useState(false);
  const [penggantiInfo, setPenggantiInfo] = useState({ mapel: 'Bahasa Arab', kelas: '7B', alasan: 'Guru berhalangan di hari asli' });
  const [scheduleDetails, setScheduleDetails] = useState<{subject: any, classData: any, schedule: any} | null>(null);

  // Stats / Popup Rekap
  const [showRekap, setShowRekap] = useState(false);
  const [rekapData, setRekapData] = useState({ hadir: 0, sakit: 0, izin: 0, alpa: 0 });
  const [isSimulating, setIsSimulating] = useState(false);

  // In a real app, this ID comes from auth context. Using "1" (Ust. Ahmad Zainudin).
  const teacherId = "1";

  useEffect(() => {
    const init = async () => {
      await AbsenService.initializeDb();
      fetchData();
    };
    init();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    // 1. Get Teacher's Schedule
    const schedule = await AbsenService.getCurrentSchedule(teacherId);
    if (schedule) {
      const details = await AbsenService.getScheduleDetails(schedule.id);
      setScheduleDetails(details);

      // 2. See if there's an active session for today
      const today = new Date().toISOString().split('T')[0];
      const activeSession = await AbsenService.getSessionForSchedule(schedule.id, today);
      
      if (activeSession) {
        setSession(activeSession);
        const r = await AbsenService.getAttendanceRecords(activeSession.id);
        setRecords(r);
      }
    }
    setLoading(false);
  };

  const handleStartClass = async () => {
    if (!scheduleDetails) return;
    const newSession = await AbsenService.openSession(scheduleDetails.schedule.id, isSesiPengganti, penggantiInfo);
    setSession(newSession);
    const r = await AbsenService.getAttendanceRecords(newSession.id);
    setRecords(r);
  };

  const handleEndClass = async () => {
    if (!session) return;
    if(!window.confirm('Tutup sesi kelas sekarang? Siswa yang tidak absen akan dialpakan.')) return;
    
    await AbsenService.closeSession(session.id);
    const updatedRecords = await AbsenService.getAttendanceRecords(session.id);
    
    // Set Rekap Data
    setRekapData({
       hadir: updatedRecords.filter(r => r.status === 'HADIR').length,
       sakit: updatedRecords.filter(r => r.status === 'SAKIT').length,
       izin: updatedRecords.filter(r => r.status === 'IZIN').length,
       alpa: updatedRecords.filter(r => ['ALPHA', 'BELUM_ABSEN'].includes(r.status)).length,
    });
    setShowRekap(true);
    fetchData(); // Refresh to lock the session
  };

  const simulateRandomScan = async () => {
    if (session?.status !== 'OPEN' || isSimulating) return;
    setIsSimulating(true);

    const absentRecords = records.filter(r => !r.waktu_masuk && r.status === 'BELUM_ABSEN');
    if (absentRecords.length === 0) {
      alert("Semua siswa sudah discan atau disetting statusnya.");
      setIsSimulating(false);
      return;
    }

    // Pick 2 to 4 random students
    const countToScan = Math.min(absentRecords.length, Math.floor(Math.random() * 3) + 2);
    const shuffled = [...absentRecords].sort(() => 0.5 - Math.random());
    const toScan = shuffled.slice(0, countToScan);

    for (let i = 0; i < toScan.length; i++) {
      await new Promise(res => setTimeout(res, 800)); // wait for visual effect
      await AbsenService.simulateRfidTap(toScan[i].id);
      const updated = await AbsenService.getAttendanceRecords(session.id);
      setRecords(updated);
    }
    setIsSimulating(false);
  };

  const toggleManualStatus = async (record: AttendanceRecord) => {
    if (session?.status !== 'OPEN') return; // Hanya bisa diubah saat kelas aktif

    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    
    if (!record.waktu_masuk) {
      if(window.confirm('Verifikasi Manual: Siswa hadir?')) {
        await AbsenService.updateRecordManual(record.id, { waktu_masuk: now, metode_masuk: 'MANUAL', status: 'HADIR' });
      } else {
        // Option to mark absent / izin / sakit
        const reason = window.prompt("Masukkan SAKIT, IZIN, atau ALPHA:");
        if(reason && ['SAKIT', 'IZIN', 'ALPHA'].includes(reason.toUpperCase())) {
           await AbsenService.updateRecordManual(record.id, { status: reason.toUpperCase() as any });
        }
      }
    } else if (record.waktu_masuk && !record.waktu_keluar) {
      await AbsenService.updateRecordManual(record.id, { waktu_keluar: now, metode_keluar: 'MANUAL' });
    } else if (record.waktu_masuk && record.waktu_keluar) {
      if(window.confirm('Hapus riwayat absen siswa ini (Reset)?')) {
        await AbsenService.updateRecordManual(record.id, { waktu_masuk: null, metode_masuk: null, waktu_keluar: null, metode_keluar: null, status: 'BELUM_ABSEN' });
      }
    }
    
    // Refresh records
    const r = await AbsenService.getAttendanceRecords(session.id);
    setRecords(r);
  };

  const performRfidTap = async (recordId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (session?.status !== 'OPEN') {
      alert('RFID masih terkunci! Anda (Guru) harus membuka sesi kelas terlebih dahulu.');
      return;
    }
    const record = records.find(r => r.id === recordId);
    if(record && record.waktu_keluar) {
       alert('Siswa ini sudah melakukan absen keluar.');
       return;
    }

    await AbsenService.simulateRfidTap(recordId);
    
    // Refresh records
    const r = await AbsenService.getAttendanceRecords(session.id);
    setRecords(r);
  };

  if (loading) {
     return <div className="p-12 text-center text-neutral-500 font-bold animate-pulse">Memuat Arsitektur Sistem Sesi...</div>;
  }

  const classStatus = session ? session.status : 'WAITING';
  const sessionTime = { start: session?.waktu_dibuka || null, end: session?.waktu_ditutup || null };

  const displaySubject = session?.nama_mapel || scheduleDetails?.subject?.nama || 'Mata Pelajaran';
  const displayClass = session?.nama_kelas || scheduleDetails?.classData?.nama || 'Kelas';

  const totalHadir = records.filter(r => r.status === 'HADIR').length;
  const totalSiswa = records.length;

  const exportColumns = [
    { header: 'Nama Siswa', key: 'namaSiswa' },
    { header: 'NISN', key: 'nisnSiswa' },
    { header: 'Status', key: 'status' },
    { header: 'Waktu Masuk', key: 'waktu_masuk' },
    { header: 'Waktu Keluar', key: 'waktu_keluar' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-12 relative overflow-hidden">
      
      {/* Modal Rekap Sesi */}
      <AnimatePresence>
        {showRekap && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-neutral-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-10" />
              
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <h2 className="text-2xl font-black text-neutral-900 mb-2">Sesi Ditutup</h2>
              <p className="text-neutral-500 font-medium mb-8">Berita Acara Kehadiran Kelas ini telah direkam untuk {displaySubject} kelas {displayClass}.</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Hadir</p>
                  <p className="text-3xl font-black text-emerald-700">{rekapData.hadir}</p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Sakit</p>
                  <p className="text-3xl font-black text-blue-700">{rekapData.sakit}</p>
                </div>
                <div className="bg-orange-50 rounded-2xl p-4 border border-orange-100">
                  <p className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-1">Izin</p>
                  <p className="text-3xl font-black text-orange-700">{rekapData.izin}</p>
                </div>
                <div className="bg-rose-50 rounded-2xl p-4 border border-rose-100">
                  <p className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-1">Alpa/Bolos</p>
                  <p className="text-3xl font-black text-rose-700">{rekapData.alpa}</p>
                </div>
              </div>
              
              <button 
                onClick={() => setShowRekap(false)}
                className="w-full py-4 rounded-xl bg-neutral-900 text-white font-bold hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-900/10"
              >
                Tutup Laporan
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navigation & Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-8"
      >
        <Link to="/dash/guru" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-neutral-900 transition-colors mb-6 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm w-fit">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Dasbor
        </Link>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          <div className="flex-1">
             <div className="inline-flex items-center gap-2 bg-neutral-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
              {session?.is_pengganti ? 'SESI PENGGANTI' : 'SESI REGULER'}
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-neutral-900 mb-2 tracking-tight">Kendalikan Sesi Kelas</h1>
            <p className="text-neutral-500 font-medium max-w-2xl text-base leading-relaxed">
              Buka sesi untuk mengaktifkan mesin RFID di kelas. Pantau kehadiran siswa secara realtime dan tutup sesi saat kelas berakhir.
            </p>
          </div>

          {/* Action Control Panel */}
          <div className="w-full lg:w-[400px] shrink-0">
             <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-xl shadow-neutral-200/40 relative overflow-hidden">
                {/* Decorative glow */}
                <div className={cn(
                  "absolute top-0 right-0 w-32 h-32 blur-3xl opacity-20 pointer-events-none rounded-full transition-colors duration-1000",
                  classStatus === 'WAITING' ? "bg-amber-500" : classStatus === 'OPEN' ? "bg-emerald-500" : "bg-neutral-500"
                )} />

                <div className="relative z-10 flex flex-col gap-4">
                  {classStatus === 'WAITING' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-3">
                      <label className="flex items-center gap-3 text-sm font-bold text-neutral-700 cursor-pointer p-3 bg-neutral-50 rounded-xl border border-neutral-200/60 hover:bg-neutral-100 transition-colors">
                        <input 
                          type="checkbox" 
                          className="w-5 h-5 rounded-md text-emerald-600 focus:ring-emerald-500 border-neutral-300" 
                          checked={isSesiPengganti} 
                          onChange={(e) => setIsSesiPengganti(e.target.checked)} 
                        />
                        Atur sebagai Sesi Pengganti
                      </label>
                      
                      <AnimatePresence>
                        {isSesiPengganti && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }} 
                            exit={{ opacity: 0, height: 0 }}
                            className="flex flex-col gap-3 overflow-hidden"
                          >
                             <div className="grid grid-cols-2 gap-3">
                               <select className="bg-white border border-neutral-200 text-sm rounded-xl px-4 py-3 font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none" value={penggantiInfo.mapel} onChange={(e) => setPenggantiInfo({...penggantiInfo, mapel: e.target.value})}>
                                 <option>Bahasa Arab</option>
                                 <option>Matematika</option>
                               </select>
                               <select className="bg-white border border-neutral-200 text-sm rounded-xl px-4 py-3 font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none" value={penggantiInfo.kelas} onChange={(e) => setPenggantiInfo({...penggantiInfo, kelas: e.target.value})}>
                                 <option>7B</option>
                                 <option>8A</option>
                               </select>
                             </div>
                             <input type="text" className="bg-white border border-neutral-200 text-sm rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Alasan (contoh: Mengganti jam kosong)" value={penggantiInfo.alasan} onChange={(e) => setPenggantiInfo({...penggantiInfo, alasan: e.target.value})} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      <button 
                        onClick={handleStartClass}
                        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] mt-2 group"
                      >
                        <PlayCircle className="w-6 h-6 group-hover:scale-110 transition-transform" /> Buka & Aktifkan RFID
                      </button>
                    </motion.div>
                  )}

                  {classStatus === 'OPEN' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-3">
                      <button 
                        onClick={simulateRandomScan}
                        disabled={isSimulating}
                        className="w-full flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-600 disabled:cursor-not-allowed text-white px-6 py-4 rounded-2xl font-bold transition-all active:scale-[0.98] group"
                      >
                         {isSimulating ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                         ) : (
                            <><Fingerprint className="w-5 h-5 group-hover:scale-110 transition-transform" /> Simulasikan 2-4 Siswa Scan</>
                         )}
                      </button>

                      <button 
                        onClick={handleEndClass}
                        className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-rose-600/20 transition-all active:scale-[0.98] group mt-2"
                      >
                        <Square className="w-5 h-5 group-hover:scale-110 transition-transform" /> Akhiri Sesi Kelas
                      </button>
                    </motion.div>
                  )}

                  {classStatus === 'CLOSED' && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full flex items-center justify-center gap-3 bg-neutral-100 text-neutral-600 px-6 py-4 rounded-2xl font-extrabold border border-neutral-200">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" /> Sesi Telah Selesai
                    </motion.div>
                  )}
                </div>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Info & Status Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        className="grid lg:grid-cols-3 gap-4 mb-8"
      >
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-neutral-100 shadow-sm shadow-neutral-200/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
           <div>
             <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-1">Mata Pelajaran</h3>
             <p className="text-xl font-extrabold text-neutral-900">
               {displaySubject} 
               <span className="text-emerald-600 ml-2">({displayClass})</span>
             </p>
           </div>
           
           <div className={cn(
             "px-6 py-3 rounded-2xl flex items-center gap-3 font-bold text-sm shrink-0",
             classStatus === 'WAITING' ? "bg-amber-50 text-amber-700 border border-amber-200/50" :
             classStatus === 'OPEN' ? "bg-emerald-50 text-emerald-700 border border-emerald-200/50" :
             "bg-neutral-100 text-neutral-600 border border-neutral-200/50"
           )}>
             <div className="relative flex items-center justify-center">
               {classStatus === 'OPEN' ? (
                 <>
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                   <Unlock className="w-5 h-5 relative" />
                 </>
               ) : classStatus === 'WAITING' ? (
                 <Lock className="w-5 h-5" />
               ) : (
                 <CheckCircle2 className="w-5 h-5" />
               )}
             </div>
             {classStatus === 'WAITING' ? 'Scanner RFID Terkunci' : classStatus === 'OPEN' ? 'RFID Aktif Menerima Scan' : 'Sesi Ditutup'}
           </div>
        </div>

        <div className="bg-neutral-900 rounded-3xl p-6 shadow-xl shadow-neutral-900/10 flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px]" />
           <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-3">Waktu Sesi</h3>
           <div className="flex flex-col gap-1.5">
             <div className="flex items-center justify-between text-white font-mono text-sm">
                <span className="text-neutral-400 font-sans font-medium">Buka</span>
                <span className="font-bold">{formatTime(sessionTime.start)}</span>
             </div>
             <div className="w-full border-t border-neutral-700 border-dashed my-1" />
             <div className="flex items-center justify-between text-white font-mono text-sm">
                <span className="text-neutral-400 font-sans font-medium">Tutup</span>
                <span className="font-bold">{formatTime(sessionTime.end)}</span>
             </div>
           </div>
        </div>
      </motion.div>

      {/* Student List */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-3xl border border-neutral-100 shadow-sm shadow-neutral-200/40 overflow-hidden"
      >
         <div className="bg-neutral-50 px-6 py-5 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-neutral-800 text-lg">Daftar Kehadiran Siswa</h2>
              <p className="text-sm font-medium text-neutral-500 mt-1">Klik pada baris siswa untuk mengubah status secara manual.</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
               <div className="bg-white border border-neutral-200 px-4 py-2 rounded-xl flex items-center gap-3 shadow-sm">
                 <span className="text-sm font-semibold text-neutral-500">Total Hadir:</span>
                 <span className="text-lg font-bold text-emerald-600 bg-emerald-50 px-3 py-0.5 rounded-lg">
                   {totalHadir} <span className="text-neutral-400 text-sm">/ {totalSiswa}</span>
                 </span>
               </div>
               <DropdownEkspor 
                 data={records}
                 filename={`Kehadiran_${displayClass}_${new Date().toISOString().split('T')[0]}`} 
                 columns={exportColumns}
                 title={`Laporan Kehadiran Kelas ${displayClass}`} 
               />
            </div>
         </div>
         
         <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-600">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-200 uppercase text-[11px] tracking-widest">
              <tr>
                <th className="px-6 py-4 w-16 text-center">St</th>
                <th className="px-6 py-4">Nama Lengkap</th>
                <th className="px-6 py-4">Jam Masuk (IN)</th>
                <th className="px-6 py-4">Jam Keluar (OUT)</th>
                <th className="px-6 py-4 text-right">Aksi Simulasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((r) => (
                <tr 
                  key={r.id} 
                  className={cn(
                    "transition-colors group hover:bg-slate-50",
                    classStatus === 'OPEN' ? "cursor-pointer" : ""
                  )}
                  onClick={() => toggleManualStatus(r)}
                >
                  <td className="px-6 py-4">
                     <div className="flex justify-center">
                        {(r.waktu_masuk && r.waktu_keluar) ? (
                          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        ) : r.waktu_masuk ? (
                          <div className="relative w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                            <Clock className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 border-2 border-white rounded-full animate-pulse"></span>
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-300 group-hover:text-neutral-400 flex items-center justify-center transition-colors">
                            <Circle className="w-5 h-5" />
                          </div>
                        )}
                     </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className="font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors text-base">{r.namaSiswa}</span>
                       {r.status !== 'HADIR' && r.status !== 'BELUM_ABSEN' && (
                         <span className={cn(
                           "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase",
                           r.status === 'ALPHA' ? 'bg-rose-100 text-rose-700' :
                           r.status === 'SAKIT' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                         )}>{r.status}</span>
                       )}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">NISN: {r.nisnSiswa}</div>
                  </td>
                  
                  {/* KOLOM IN */}
                  <td className="px-6 py-4">
                     {r.waktu_masuk ? (
                        <div>
                          <div className="font-mono text-neutral-900 text-sm font-bold bg-neutral-100 w-fit px-2 py-0.5 rounded-md mb-1">{formatTime(r.waktu_masuk)}</div>
                          <span className={cn(
                            "text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider",
                            r.metode_masuk === 'RFID' ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
                          )}>
                             {r.metode_masuk}
                          </span>
                        </div>
                     ) : (
                        <span className="text-neutral-300 italic text-xs font-semibold px-2">—</span>
                     )}
                  </td>

                  {/* KOLOM OUT */}
                  <td className="px-6 py-4">
                     {r.waktu_keluar ? (
                        <div>
                          <div className="font-mono text-neutral-900 text-sm font-bold bg-neutral-100 w-fit px-2 py-0.5 rounded-md mb-1">{formatTime(r.waktu_keluar)}</div>
                          <span className={cn(
                            "text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider",
                            r.metode_keluar === 'RFID' ? "bg-blue-50 text-blue-600" : 
                            r.metode_keluar === 'MANUAL' ? "bg-purple-50 text-purple-600" :
                            "bg-rose-50 text-rose-600"
                          )}>
                             {r.metode_keluar}
                          </span>
                        </div>
                     ) : r.waktu_masuk ? (
                        <span className="text-amber-500 italic text-xs font-bold animate-pulse px-2 bg-amber-50 py-1 rounded-lg">Menunggu...</span>
                     ) : (
                        <span className="text-neutral-300 italic text-xs font-semibold px-2">—</span>
                     )}
                  </td>

                  {/* SIMULASI RFID */}
                  <td className="px-6 py-4 text-right">
                     <button 
                       onClick={(e) => performRfidTap(r.id, e)}
                       disabled={classStatus !== 'OPEN' || !!r.waktu_keluar}
                       className={cn(
                         "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all active:scale-95",
                         (classStatus === 'OPEN' && !r.waktu_keluar) 
                           ? "bg-neutral-900 text-white hover:bg-neutral-800 shadow-md shadow-neutral-900/10"
                           : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                       )}
                     >
                       <Fingerprint className="w-4 h-4" /> Tap RFID
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}


