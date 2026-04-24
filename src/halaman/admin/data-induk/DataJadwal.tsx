import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, CalendarDays, Users, Clock, MoreHorizontal, CheckCircle, X, Import } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DropdownEkspor from '../../../utilitas/DropdownEkspor';
import ModalImportData from '../../../komponen/antarmuka/ModalImportData';

export default function DataJadwal() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua');
  const [filterHari, setFilterHari] = useState('Semua');
  const [jadwalConfig, setJadwalConfig] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal Import State
  const [isImportOpen, setIsImportOpen] = useState(false);

  // [SIMULASI] State untuk Edit & Toast
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [currentEdit, setCurrentEdit] = useState<any>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jadwalRes, kelasRes, subjectRes, teacherRes] = await Promise.all([
          fetch('/data/jadwal.json'),
          fetch('/data/kelas.json'),
          fetch('/data/mata_pelajaran.json'),
          fetch('/data/guru.json')
        ]);
        const jadwalData = await jadwalRes.json();
        const kelasData = await kelasRes.json();
        const subjectData = await subjectRes.json();
        const teacherData = await teacherRes.json();

        const enriched = jadwalData.map((j: any) => {
          const mapel = subjectData.find((s: any) => s.id === j.id_mapel);
          const teacher = teacherData.find((t: any) => t.id === mapel?.id_guru);
          const kelas = kelasData.find((c: any) => c.id === j.id_kelas);
          const hariStr = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][j.hari];

          return {
            ...j,
            uniqueId: Math.random().toString(36).substr(2, 9), // Untuk animasi key
            mapel_name: mapel?.nama || 'Unknown',
            guru_name: teacher?.nama || 'Unknown',
            kelas_name: kelas?.nama || 'Unknown',
            hari: hariStr,
          };
        });

        setJadwalConfig(enriched);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleEditClick = (item: any) => {
    setCurrentEdit({ ...item });
    setEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    // [SIMULASI] Update state secara langsung
    setJadwalConfig(prev => prev.map(j => {
      if (j.id === currentEdit.id && j.id_kelas === currentEdit.id_kelas && j.id_mapel === currentEdit.id_mapel) {
         return {
           ...j,
           hari: currentEdit.hari,
           waktu_mulai: currentEdit.waktu_mulai,
           waktu_selesai: currentEdit.waktu_selesai,
           _flash: true // Tandai untuk efek animasi
         };
      }
      return j;
    }));

    setEditModalOpen(false);
    setToastMessage(`Jadwal ${currentEdit.mapel_name} berhasil diperbarui!`);
    setShowToast(true);

    // Hilangkan flag flash setelah beberapa detik
    setTimeout(() => {
       setJadwalConfig(prev => prev.map(j => j._flash ? { ...j, _flash: false } : j));
    }, 2000);

    setTimeout(() => {
       setShowToast(false);
    }, 4000);
  };

  const handleImportData = (importedData: any[]) => {
    // Simulasi penambahan data jadwal
    const enriched = importedData.map((j: any) => ({
      ...j,
      uniqueId: Math.random().toString(36).substr(2, 9),
      mapel_name: j.mapel_name || 'Mapel Import',
      guru_name: j.guru_name || 'Guru Import',
      kelas_name: j.kelas_name || 'Kelas Import',
      hari: j.hari || 'Senin',
    }));
    setJadwalConfig(prev => [...enriched, ...prev]);
  };

  const filteredJadwal = jadwalConfig.filter(item => {
    const queryLower = searchQuery.toLowerCase();
    const matchSearch = item.mapel_name.toLowerCase().includes(queryLower) || 
                        item.kelas_name.toLowerCase().includes(queryLower) ||
                        item.guru_name.toLowerCase().includes(queryLower);
    
    const matchKelas = filterKelas === 'Semua' ? true : item.kelas_name === filterKelas;
    const matchHari = filterHari === 'Semua' ? true : item.hari === filterHari;

    return matchSearch && matchKelas && matchHari;
  });

  const exportColumns = [
    { header: 'Hari', key: 'hari' },
    { header: 'Jam Mulai', key: 'waktu_mulai' },
    { header: 'Jam Selesai', key: 'waktu_selesai' },
    { header: 'Kelas', key: 'kelas_name' },
    { header: 'Mata Pelajaran', key: 'mapel_name' },
    { header: 'Guru', key: 'guru_name' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 font-sans relative">
      {/* Toast Animasi */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-neutral-900 text-white px-6 py-4 rounded-2xl shadow-2xl shadow-neutral-900/20"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle className="w-5 h-5 text-neutral-900" />
            </div>
            <div>
              <p className="font-bold text-sm">Berhasil!</p>
              <p className="text-xs text-neutral-400">{toastMessage}</p>
            </div>
            <button onClick={() => setShowToast(false)} className="ml-4 p-1 hover:bg-neutral-800 rounded-lg">
              <X className="w-4 h-4 text-neutral-400" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Edit Jadwal */}
      <AnimatePresence>
        {editModalOpen && currentEdit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-neutral-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">Ubah Jadwal</h3>
                  <p className="text-sm text-neutral-500">{currentEdit.mapel_name} - Kelas {currentEdit.kelas_name}</p>
                </div>
                <button onClick={() => setEditModalOpen(false)} className="p-2 text-neutral-400 hover:bg-neutral-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-neutral-700">Hari Mengajar</label>
                  <select 
                    value={currentEdit.hari} 
                    onChange={(e) => setCurrentEdit({...currentEdit, hari: e.target.value})}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none font-medium"
                  >
                    {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Ahad'].map(h => (
                       <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-neutral-700">Jam Mulai</label>
                    <input 
                      type="time" 
                      value={currentEdit.waktu_mulai} 
                      onChange={(e) => setCurrentEdit({...currentEdit, waktu_mulai: e.target.value})}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-neutral-700">Jam Selesai</label>
                    <input 
                      type="time" 
                      value={currentEdit.waktu_selesai} 
                      onChange={(e) => setCurrentEdit({...currentEdit, waktu_selesai: e.target.value})}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="px-6 py-5 bg-neutral-50 border-t border-neutral-100 flex justify-end gap-3">
                <button onClick={() => setEditModalOpen(false)} className="px-5 py-2.5 font-bold text-neutral-600 hover:bg-neutral-200 rounded-xl transition-colors text-sm">
                  Batal
                </button>
                <button onClick={handleSaveEdit} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 transition-all active:scale-95 text-sm">
                  Simpan Perubahan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Jadwal Kelas</h1>
          <p className="text-neutral-500 mt-1 font-medium">Atur pemetaan jam pelajaran untuk setiap kelas.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => setIsImportOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-neutral-200 hover:border-emerald-500 hover:text-emerald-600 text-neutral-700 text-sm font-bold rounded-xl shadow-sm transition-all"
          >
            <Import className="w-4 h-4" /> Import Data
          </button>
          <DropdownEkspor 
            data={filteredJadwal} 
            filename="Data_Jadwal" 
            columns={exportColumns}
            title="Laporan Jadwal Kelas" 
          />
          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-neutral-900/10 transition-all active:scale-95">
            <Plus className="w-4 h-4" /> Tambah Jadwal
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      >
        <div className="p-5 border-b border-neutral-100 flex flex-col xl:flex-row items-start xl:items-center gap-4 bg-white">
          
          <div className="relative w-full xl:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input 
              type="text" 
              placeholder="Cari Mapel atau Guru..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200/60 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
             <div className="flex items-center gap-2 bg-neutral-50 border border-neutral-200/60 rounded-xl px-4 py-3 shadow-sm flex-1 sm:flex-none transition-colors focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500">
                <Users className="w-4 h-4 text-emerald-600 shrink-0" />
                <select 
                  value={filterKelas}
                  onChange={(e) => setFilterKelas(e.target.value)}
                  className="bg-transparent text-sm font-bold text-neutral-700 outline-none w-full cursor-pointer"
                >
                  <option value="Semua">Semua Kelas</option>
                  <option value="7A">7A</option>
                  <option value="7B">7B</option>
                  <option value="8A">8A</option>
                  <option value="9A">9A</option>
                </select>
             </div>

             <div className="flex items-center gap-2 bg-neutral-50 border border-neutral-200/60 rounded-xl px-4 py-3 shadow-sm flex-1 sm:flex-none transition-colors focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500">
                <CalendarDays className="w-4 h-4 text-emerald-600 shrink-0" />
                <select 
                  value={filterHari}
                  onChange={(e) => setFilterHari(e.target.value)}
                  className="bg-transparent text-sm font-bold text-neutral-700 outline-none w-full cursor-pointer"
                >
                  <option value="Semua">Semua Hari</option>
                  <option value="Senin">Senin</option>
                  <option value="Selasa">Selasa</option>
                  <option value="Rabu">Rabu</option>
                  <option value="Kamis">Kamis</option>
                  <option value="Jumat">Jumat</option>
                  <option value="Sabtu">Sabtu</option>
                </select>
             </div>
          </div>

        </div>
        
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-5 uppercase tracking-widest min-w-[120px]">Waktu</th>
                <th className="px-6 py-5 uppercase tracking-widest text-center">Kelas</th>
                <th className="px-6 py-5 uppercase tracking-widest min-w-[200px]">Mapel & Guru</th>
                <th className="px-6 py-5 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100/80">
              {loading ? (
                 <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-neutral-400 font-medium animate-pulse">Memuat data jadwal...</td>
                 </tr>
              ) : filteredJadwal.length > 0 ? filteredJadwal.map((m, idx) => (
                <tr key={m.uniqueId || idx} className={`transition-all duration-1000 group ${m._flash ? 'bg-emerald-50' : 'hover:bg-slate-50'}`}>
                  <td className="px-6 py-5">
                     <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100 block w-fit mb-1.5">
                        {m.hari}
                     </span>
                     <div className="flex items-center gap-1.5 text-slate-800 font-bold font-mono">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{m.waktu_mulai}</span>
                        <span className="text-slate-400 font-normal">-</span>
                        <span className="text-slate-500">{m.waktu_selesai}</span>
                     </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="font-extrabold tracking-wider text-slate-800 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 inline-flex items-center justify-center">
                      {m.kelas_name}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-800 text-base mb-1">{m.mapel_name}</div>
                    <div className="text-xs font-semibold text-slate-500">{m.guru_name}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleEditClick(m)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Hapus">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center justify-center text-neutral-400">
                         <CalendarDays className="w-12 h-12 text-neutral-200 mb-3" />
                         <p className="font-bold text-neutral-500">Tidak ada jadwal.</p>
                         <p className="text-sm">Silakan ubah filter atau lakukan pencarian lain.</p>
                      </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      <ModalImportData
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImportData}
        columnsMapping={exportColumns}
      />
    </div>
  );
}
