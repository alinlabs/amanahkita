import React, { useState, useEffect } from 'react';
import ModalDasarAnimasi from '../antarmuka/ModalDasarAnimasi';
import { Save, CheckCircle2, Loader2, StickyNote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import clsx from 'clsx';

export interface AbsenData {
  id: string;
  id_siswa: string;
  student_name?: string;
  kelas_name?: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpa';
  notes?: string;
  date?: string;
  [key: string]: any;
}

interface FormEditAbsenProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: AbsenData | null;
  onSubmit: (data: AbsenData) => void;
}

export default function FormEditAbsen({ isOpen, onClose, initialData, onSubmit }: FormEditAbsenProps) {
  const [formData, setFormData] = useState<AbsenData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({ ...initialData });
      setShowSuccess(false);
      setIsSubmitting(false);
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => prev ? { ...prev, [name]: value } : null);
  };

  const handleStatusChange = (status: AbsenData['status']) => {
    setFormData((prev) => prev ? { ...prev, status } : null);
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

  const statusOptions: { value: AbsenData['status']; label: string; colorClass: string; bgClass: string }[] = [
    { value: 'hadir', label: 'Hadir', colorClass: 'text-emerald-700 border-emerald-200 hover:border-emerald-500', bgClass: 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20' },
    { value: 'sakit', label: 'Sakit', colorClass: 'text-blue-700 border-blue-200 hover:border-blue-500', bgClass: 'bg-blue-50 border-blue-500 ring-2 ring-blue-500/20' },
    { value: 'izin', label: 'Izin', colorClass: 'text-amber-700 border-amber-200 hover:border-amber-500', bgClass: 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20' },
    { value: 'alpa', label: 'Alpa', colorClass: 'text-rose-700 border-rose-200 hover:border-rose-500', bgClass: 'bg-rose-50 border-rose-500 ring-2 ring-rose-500/20' },
  ];

  return (
    <ModalDasarAnimasi
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Rekap Absensi"
      description="Ubah status kehadiran atau tambahkan catatan khusus untuk siswa ini."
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
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4 text-teal-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Pembaruan Berhasil!</h3>
            <p className="text-sm font-medium text-neutral-500">
              Absensi <span className="text-neutral-800 font-bold">{formData?.student_name}</span> telah diperbarui menjadi <span className="uppercase text-neutral-800 font-bold">{formData?.status}</span>.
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
            {/* Info Siswa (Readonly) */}
            <div className="flex flex-col gap-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Siswa</span>
              <span className="text-sm font-bold text-slate-800">{formData?.student_name || 'Tidak diketahui'}</span>
              <span className="text-xs font-medium text-slate-500">{formData?.kelas_name || 'Kelas tidak diketahui'}</span>
            </div>

            {/* Status Radio Buttons */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-neutral-700">Status Kehadiran</label>
              <div className="grid grid-cols-2 gap-3">
                {statusOptions.map((opt) => {
                  const isSelected = formData?.status === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleStatusChange(opt.value)}
                      className={clsx(
                        "py-3 px-4 rounded-xl border text-sm font-bold transition-all text-center",
                        isSelected ? opt.bgClass + " " + opt.colorClass : "bg-white text-neutral-600 " + opt.colorClass
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-neutral-700">Catatan Khusus <span className="text-neutral-400 font-normal">(Opsional)</span></label>
              <div className="relative">
                <StickyNote className="absolute left-3.5 top-3 w-4 h-4 text-neutral-400" />
                <textarea
                  name="notes"
                  value={formData?.notes || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm font-medium text-neutral-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"
                  placeholder="Tambahkan keterangan (misal: Surat dokter menyusul)..."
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
                className="relative flex items-center justify-center gap-2 px-6 py-2.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white text-sm font-bold rounded-xl shadow-lg shadow-teal-600/20 transition-all disabled:opacity-80 disabled:cursor-wait"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Update Absensi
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
