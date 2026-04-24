import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, BookOpen, MoreHorizontal, Filter, Import } from 'lucide-react';
import { motion } from 'motion/react';
import DropdownEkspor from '../../../utilitas/DropdownEkspor';
import ModalImportData from '../../../komponen/antarmuka/ModalImportData';

export default function DataMapel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mapelConfig, setMapelConfig] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal Import State
  const [isImportOpen, setIsImportOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectRes, teacherRes] = await Promise.all([
          fetch('/data/mata_pelajaran.json'),
          fetch('/data/guru.json')
        ]);
        const subjectData = await subjectRes.json();
        const teacherData = await teacherRes.json();

        const enriched = subjectData.map((s: any) => {
          const teacher = teacherData.find((t: any) => t.id === s.id_guru);
          return {
            ...s,
            guru_name: teacher?.nama || 'Unknown',
            kode: `MPL-00${s.id}` // dummy code
          };
        });

        setMapelConfig(enriched);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleImportData = (importedData: any[]) => {
    const enriched = importedData.map((s: any) => ({
      ...s,
      guru_name: s.guru_name || 'Guru Baru',
      kode: s.kode || `MPL-${Math.floor(Math.random()*1000)}`
    }));
    setMapelConfig(prev => [...enriched, ...prev]);
  };

  const filteredMapel = mapelConfig.filter(item => {
    const queryLower = searchQuery.toLowerCase();
    return item.nama.toLowerCase().includes(queryLower) || 
           item.guru_name.toLowerCase().includes(queryLower) ||
           item.kode.toLowerCase().includes(queryLower);
  });

  const exportColumns = [
    { header: 'Kode Mapel', key: 'kode' },
    { header: 'Mata Pelajaran', key: 'nama' },
    { header: 'Guru Pengampu', key: 'guru_name' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto pb-20 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Data Mata Pelajaran</h1>
          <p className="text-neutral-500 mt-1 font-medium">Kelola daftar mata pelajaran murni dan guru pengampu utamanya.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => setIsImportOpen(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-neutral-200 hover:border-emerald-500 hover:text-emerald-600 text-neutral-700 text-sm font-bold rounded-xl shadow-sm transition-all"
          >
            <Import className="w-4 h-4" /> Import Data
          </button>
          <DropdownEkspor 
            data={filteredMapel} 
            filename="Data_Mata_Pelajaran" 
            columns={exportColumns}
            title="Laporan Mata Pelajaran" 
          />
          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-neutral-900/10 transition-all active:scale-95">
            <Plus className="w-4 h-4" /> Tambah Mata Pelajaran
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
              placeholder="Cari Kode, Nama Mapel, atau Guru..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200/60 rounded-xl text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-white border border-neutral-200 text-neutral-600 text-sm font-bold rounded-xl hover:bg-neutral-50 transition-colors shadow-sm">
            <Filter className="w-4 h-4" /> Filter Guru
          </button>
        </div>
        
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-5 uppercase tracking-widest">Kode Mapel</th>
                <th className="px-6 py-5 uppercase tracking-widest min-w-[250px]">Mata Pelajaran</th>
                <th className="px-6 py-5 uppercase tracking-widest min-w-[200px]">Guru Penanggung Jawab</th>
                <th className="px-6 py-5 uppercase tracking-widest text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100/80">
              {loading ? (
                 <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-neutral-400 font-medium animate-pulse">Memuat data mapel...</td>
                 </tr>
              ) : filteredMapel.length > 0 ? filteredMapel.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-5 font-mono text-sm text-slate-500">
                    <span className="inline-flex font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/60">
                      {m.kode}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                     <span className="font-bold text-slate-800">{m.nama}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                       <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-bold text-xs">
                          {m.guru_name.replace(/[^a-zA-Z]/g, '').charAt(0)}
                       </div>
                       <span className="font-bold text-slate-600">{m.guru_name}</span>
                     </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors border border-transparent hover:border-blue-100" title="Edit">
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
                         <BookOpen className="w-12 h-12 text-neutral-200 mb-3" />
                         <p className="font-bold text-neutral-500">Tidak ada mapel yang ditemukan.</p>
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
