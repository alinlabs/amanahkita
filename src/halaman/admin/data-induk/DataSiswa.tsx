import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, MoreHorizontal, Filter, Import } from 'lucide-react';
import { motion } from 'motion/react';
import DropdownEkspor from '../../../utilitas/DropdownEkspor';
import FormEditSiswa, { SiswaData } from '../../../komponen/formulir/FormEditSiswa';
import ModalImportData from '../../../komponen/antarmuka/ModalImportData';

export default function DataSiswa() {
  const [siswaConfig, setSiswaConfig] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal Edit State
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<SiswaData | null>(null);
  
  // Modal Import State
  const [isImportOpen, setIsImportOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [siswaRes, kelasRes] = await Promise.all([
          fetch('/data/siswa.json'),
          fetch('/data/kelas.json')
        ]);
        const siswaData = await siswaRes.json();
        const kelasData = await kelasRes.json();

        // Join data
        const enriched = siswaData.map((s: any) => ({
          ...s,
          kelas_nama: kelasData.find((k: any) => k.id === s.id_kelas)?.name || 'Unknown',
          rfid: `04:${Math.floor(Math.random()*90 + 10)}:XX:XX:XX:XX` // Dummy RFID since it is not in JSON
        }));
        setSiswaConfig(enriched);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleEditClick = (siswa: any) => {
    setSelectedDoc(siswa);
    setIsEditOpen(true);
  };

  const handleEditSubmit = (updatedData: SiswaData) => {
    // Optimistic update
    setSiswaConfig(prev => prev.map(s => 
      s.id === updatedData.id ? { ...s, ...updatedData, kelas_nama: updatedData.id_kelas === '1' ? 'X IPA 1' : updatedData.id_kelas === '2' ? 'X IPA 2' : 'X IPS 1' } : s
    ));
    console.log("Updated data:", updatedData);
  };
  
  const handleImportData = (importedData: any[]) => {
    // Optimistic push to state
    const enriched = importedData.map((s: any) => ({
      ...s,
      kelas_nama: s.kelas_nama || 'Imported Class',
      rfid: s.rfid || `04:${Math.floor(Math.random()*90 + 10)}:XX:XX:XX:XX`
    }));
    setSiswaConfig(prev => [...enriched, ...prev]);
  };

  const exportColumns = [
    { header: 'NISN', key: 'nisn' },
    { header: 'Nama Lengkap', key: 'nama' },
    { header: 'Kelas', key: 'kelas_nama' },
    { header: 'UID RFID', key: 'rfid' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Master Data Siswa</h1>
          <p className="text-neutral-500 mt-1 font-medium">Kelola data induk siswa dan pairing kartu RFID.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => setIsImportOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-neutral-200 hover:border-emerald-500 hover:text-emerald-600 text-neutral-700 text-sm font-bold rounded-xl shadow-sm transition-all"
          >
            <Import className="w-4 h-4" /> Import Data
          </button>
          <DropdownEkspor 
            data={siswaConfig} 
            filename="Data_Siswa" 
            columns={exportColumns}
            title="Laporan Master Data Siswa" 
          />
          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-neutral-900/10 transition-all active:scale-95">
            <Plus className="w-4 h-4" /> Tambah Siswa
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
      >
        <div className="p-5 border-b border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input 
              type="text" 
              placeholder="Cari NISN atau Nama Lengkap..." 
              className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200/60 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-white border border-neutral-200 text-neutral-600 text-sm font-bold rounded-xl hover:bg-neutral-50 transition-colors shadow-sm">
            <Filter className="w-4 h-4" /> Filter Kelas
          </button>
        </div>
        
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-5 uppercase tracking-widest">NISN</th>
                <th className="px-6 py-5 uppercase tracking-widest min-w-[250px]">Nama Lengkap</th>
                <th className="px-6 py-5 uppercase tracking-widest">Kelas</th>
                <th className="px-6 py-5 uppercase tracking-widest">UID RFID</th>
                <th className="px-6 py-5 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100/80">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-neutral-400 font-medium animate-pulse">Memuat data siswa...</td>
                </tr>
              ) : siswaConfig.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-neutral-400 font-medium">Tidak ada data siswa ditemukan</td>
                </tr>
              ) : (
                siswaConfig.map((siswa, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-5 font-mono text-sm text-slate-500 font-medium">{siswa.nisn}</td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-4">
                         <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs shrink-0">
                            {siswa.nama.charAt(0)}
                         </div>
                         <span className="font-bold text-slate-800">{siswa.nama}</span>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-600">
                        {siswa.kelas_nama}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex font-mono text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100/50">
                        {siswa.rfid}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-1">
                        <button 
                          onClick={() => handleEditClick(siswa)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" 
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Render Edit Modal */}
      <FormEditSiswa 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        initialData={selectedDoc} 
        onSubmit={handleEditSubmit} 
      />

      {/* Render Import Modal */}
      <ModalImportData
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImportData}
        columnsMapping={exportColumns}
      />
    </div>
  );
}
