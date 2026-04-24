import React, { useState, useEffect } from 'react';
import ModalDasarAnimasi from '../antarmuka/ModalDasarAnimasi';
import { Save, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface SiswaData {
  id: string;
  nisn: string;
  nama: string;
  id_kelas: string;
  rfid?: string;
  [key: string]: any;
}

interface FormEditSiswaProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: SiswaData | null;
  onSubmit: (data: SiswaData) => void;
}

export default function FormEditSiswa({ isOpen, onClose, initialData, onSubmit }: FormEditSiswaProps) {
  const [formData, setFormData] = useState<SiswaData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sync initialData to local state when modal opens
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

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Simulate showing the success state for a moment before closing/triggering callback
    setTimeout(() => {
      onSubmit(formData);
      onClose();
    }, 1200);
  };

  return (
    <ModalDasarAnimasi
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Data Siswa"
      description="Update informasi biodata dan ID kartu akses siswa."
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
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Pembaruan Berhasil!</h3>
            <p className="text-sm font-medium text-neutral-500">
              Data siswa atas nama <span className="text-neutral-800 font-bold">{formData?.nama}</span> telah disimpan.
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
            {/* NISN */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">NISN</label>
              <input
                type="text"
                name="nisn"
                value={formData?.nisn || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-mono"
                placeholder="Masukkan NISN..."
              />
            </div>

            {/* Nama Lengkap */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                value={formData?.nama || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                placeholder="Nama lengkap siswa..."
              />
            </div>

            {/* Kelas & RFID - Split into columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">Kelas</label>
                <select
                  name="id_kelas"
                  value={formData?.id_kelas || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none"
                >
                  <option value="" disabled>Pilih kelas...</option>
                  <option value="1">X IPA 1</option>
                  <option value="2">X IPA 2</option>
                  <option value="3">X IPS 1</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">UID RFID</label>
                <input
                  type="text"
                  name="rfid"
                  value={formData?.rfid || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-mono uppercase"
                  placeholder="00:00:00:00"
                />
              </div>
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
                className="relative flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-80 disabled:cursor-wait"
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
