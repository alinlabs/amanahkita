import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UploadCloud, FileJson, FileText, Database, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { parseCSV, parseJSON, parseSQL } from '../../utilitas/importUtils';
import { cn } from '../../utilitas/cn';

interface ModalImportProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (data: any[]) => void;
  columnsMapping?: { header: string, key: string }[];
}

export default function ModalImportData({ isOpen, onClose, onImport, columnsMapping = [] }: ModalImportProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    setSelectedFile(file);
    setStatus('idle');
    setMessage('');
  };

  const processImport = async () => {
    if (!selectedFile) return;
    setStatus('loading');
    
    // Simulating loading animation soft
    await new Promise(r => setTimeout(r, 600));

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      try {
        let parsedData: any[] = [];
        const ext = selectedFile.name.split('.').pop()?.toLowerCase();
        
        if (ext === 'json') {
          parsedData = parseJSON(content);
        } else if (ext === 'csv') {
          parsedData = parseCSV(content, columnsMapping);
        } else if (ext === 'sql') {
          parsedData = parseSQL(content);
        } else {
          throw new Error('Format file tidak didukung. Gunakan .csv, .json, atau .sql');
        }

        if (parsedData.length === 0) {
          throw new Error('Data kosong atau gagal diurai.');
        }

        setStatus('success');
        setMessage(`Berhasil memuat ${parsedData.length} baris data.`);
        onImport(parsedData);
        setTimeout(() => {
          onClose();
          setSelectedFile(null);
          setStatus('idle');
        }, 1500);

      } catch (err: any) {
        setStatus('error');
        setMessage(err.message || 'Terjadi kesalahan saat parsing data.');
      }
    };
    reader.onerror = () => {
      setStatus('error');
      setMessage('Gagal membaca file.');
    };
    
    reader.readAsText(selectedFile);
  };

  const getFormatIcon = () => {
    if (!selectedFile) return <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-blue-500 transition-colors" />;
    const ext = selectedFile.name.split('.').pop()?.toLowerCase();
    if (ext === 'json') return <FileJson className="w-10 h-10 text-emerald-500" />;
    if (ext === 'csv') return <FileText className="w-10 h-10 text-blue-500" />;
    if (ext === 'sql') return <Database className="w-10 h-10 text-purple-500" />;
    return <FileText className="w-10 h-10 text-slate-500" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Import Data Server</h2>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <div 
                className={cn(
                  "relative group w-full h-48 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all cursor-pointer bg-slate-50/50 hover:bg-blue-50/30 overflow-hidden text-center px-4",
                  dragActive ? "border-blue-500 bg-blue-50/50" : "border-slate-200 hover:border-blue-300",
                  selectedFile ? "border-emerald-300 bg-emerald-50/30" : ""
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
              >
                <input
                  ref={inputRef}
                  type="file"
                  multiple={false}
                  accept=".csv, .json, .sql"
                  onChange={handleChange}
                  className="hidden"
                />

                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center space-y-3">
                  <motion.div
                    animate={{ y: dragActive ? -5 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {getFormatIcon()}
                  </motion.div>
                  {selectedFile ? (
                    <div>
                      <p className="text-sm font-bold text-slate-700 truncate max-w-[200px] sm:max-w-xs">{selectedFile.name}</p>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{(selectedFile.size / 1024).toFixed(1)} KB • Siap diimpor</p>
                    </div>
                  ) : (
                    <div>
                       <p className="text-sm font-semibold text-slate-700">Tarik & Lepas file ke sini</p>
                       <p className="text-xs text-slate-500 mt-1 font-medium">Bisa format CSV, JSON, atau SQL</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Toast Notification */}
              <AnimatePresence mode="popLayout">
                {status !== 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={cn(
                      "flex items-center gap-3 p-3 rounded-xl border font-medium text-sm",
                      status === 'error' ? "bg-rose-50 border-rose-100 text-rose-700" :
                      status === 'success' ? "bg-emerald-50 border-emerald-100 text-emerald-700" :
                      "bg-blue-50 border-blue-100 text-blue-700"
                    )}>
                      {status === 'loading' && <Loader2 className="w-4 h-4 animate-spin" />}
                      {status === 'success' && <CheckCircle2 className="w-4 h-4" />}
                      {status === 'error' && <AlertCircle className="w-4 h-4" />}
                      {status === 'loading' ? 'Sedang memproses file...' : message}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50 border-t border-slate-100">
              <button 
                onClick={onClose}
                className="px-4 py-2 font-semibold text-sm text-slate-600 hover:text-slate-800 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={processImport}
                disabled={!selectedFile || status === 'loading' || status === 'success'}
                className={cn(
                  "px-6 py-2 rounded-xl text-sm font-bold shadow-lg transition-all",
                  !selectedFile || status === 'loading' || status === 'success'
                    ? "bg-slate-200 text-slate-400 shadow-none cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 active:scale-95"
                )}
              >
                {status === 'loading' ? 'Memproses...' : 'Proses Import'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
