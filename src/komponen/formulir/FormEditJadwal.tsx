import React, { useState, useEffect } from 'react';
import ModalDasarAnimasi from '../antarmuka/ModalDasarAnimasi';
import { Save, CheckCircle2, Loader2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface JadwalData {
  id: string;
  id_kelas: string;
  kelas_name?: string;
  id_mapel: string;
  mapel_name?: string;
  hari: number;
  waktu_mulai: string;
  waktu_selesai: string;
  [key: string]: any;
}

interface FormEditJadwalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: JadwalData | null;
  onSubmit: (data: JadwalData) => void;
}

export default function FormEditJadwal({ isOpen, onClose, initialData, onSubmit }: FormEditJadwalProps) {
  const [formData, setFormData] = useState<JadwalData | null>(null);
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
      title="Edit Jadwal Pelajaran"
      description="Update ploting jadwal, kelas, mata pelajaran, dan rentang waktu."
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
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 text-purple-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Pembaruan Berhasil!</h3>
            <p className="text-sm font-medium text-neutral-500">
              Jadwal berhasil diupdate.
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
            {/* Kelas & Mapel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">Kelas</label>
                <select
                  name="id_kelas"
                  value={formData?.id_kelas || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all appearance-none"
                >
                  <option value="" disabled>Pilih kelas...</option>
                  <option value="1">X IPA 1</option>
                  <option value="2">X IPA 2</option>
                  <option value="3">X IPS 1</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">Mata Pelajaran</label>
                <select
                  name="id_mapel"
                  value={formData?.id_mapel || ''}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all appearance-none"
                >
                  <option value="" disabled>Pilih mapel...</option>
                  <option value="1">Pendidikan Agama Islam</option>
                  <option value="2">Bahasa Arab</option>
                  <option value="3">Matematika</option>
                </select>
              </div>
            </div>

            {/* Hari */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Hari</label>
              <select
                name="hari"
                value={formData?.hari || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all appearance-none"
              >
                <option value="" disabled>Pilih hari...</option>
                <option value="1">Senin</option>
                <option value="2">Selasa</option>
                <option value="3">Rabu</option>
                <option value="4">Kamis</option>
                <option value="5">Jumat</option>
                <option value="6">Sabtu</option>
              </select>
            </div>

            {/* Jam Mulai & Jam Selesai */}
            <div className="grid grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">Jam Mulai</label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="time"
                    name="waktu_mulai"
                    value={formData?.waktu_mulai || ''}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-bold text-neutral-700">Jam Selesai</label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="time"
                    name="waktu_selesai"
                    value={formData?.waktu_selesai || ''}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
                  />
                </div>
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
                className="relative flex items-center justify-center gap-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-purple-600/20 transition-all disabled:opacity-80 disabled:cursor-wait"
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
