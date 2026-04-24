import React, { useState, useEffect } from 'react';
import ModalDasarAnimasi from '../antarmuka/ModalDasarAnimasi';
import { Save, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface MapelData {
  id: string;
  kode: string;
  nama: string;
  id_guru: string;
  guru_name?: string;
  [key: string]: any;
}

interface FormEditMapelProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: MapelData | null;
  onSubmit: (data: MapelData) => void;
}

export default function FormEditMapel({ isOpen, onClose, initialData, onSubmit }: FormEditMapelProps) {
  const [formData, setFormData] = useState<MapelData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({ ...initialData });
      setShowSuccess(false);
      setIsSubmitting(false);
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => prev ? { ...prev, [name]: value } : null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      onSubmit(formData);
      onClose();
    }, 1200);
  };

  return (
    <ModalDasarAnimasi
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Mata Pelajaran"
      description="Sesuaikan kode, nama mapel, atau assign guru pengampu baru."
    >
      <AnimatePresence mode="wait">
        {showSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Pembaruan Berhasil!</h3>
            <p className="text-sm font-medium text-neutral-500">
              Data mata pelajaran <span className="text-neutral-800 font-bold">{formData?.nama}</span> telah disimpan.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            {/* Kode Mapel */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Kode Mapel</label>
              <input
                type="text"
                name="kode"
                value={formData?.kode || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono uppercase"
                placeholder="Misal: MPL-001"
              />
            </div>

            {/* Nama Mapel */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Nama Mata Pelajaran</label>
              <input
                type="text"
                name="nama"
                value={formData?.nama || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                placeholder="Nama mata pelajaran..."
              />
            </div>

            {/* Guru Pengajar */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Guru Pengampu Utama</label>
              <select
                name="id_guru"
                value={formData?.id_guru || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none"
              >
                <option value="" disabled>Pilih guru...</option>
                <option value="1">Ahmad Dhani, S.Pd</option>
                <option value="2">Mulan Jameela, M.Pd</option>
                <option value="3">Budi Setiawan, S.Kom</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 mt-2 border-t border-neutral-100">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-5 py-2.5 text-sm font-bold text-neutral-600 hover:bg-neutral-100 rounded-xl transition-colors disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all disabled:opacity-80 disabled:cursor-wait"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Simpan Perubahan
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </ModalDasarAnimasi>
  );
}
