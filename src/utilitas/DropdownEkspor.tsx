import React, { useState, useRef, useEffect } from 'react';
import { Download, FileJson, FileText, FileSpreadsheet, FileIcon, FileType2, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { exportToJSON, exportToCSV, exportToTXT, exportToDOC, exportToPDF, exportToSQL } from './utilitasEkspor';
import { cn } from './cn';
import { createPortal } from 'react-dom';

interface DropdownEksporProps {
  data: any[];
  filename: string;
  columns: { header: string, key: string }[];
  title?: string;
}

export default function DropdownEkspor({ data, filename, columns, title }: DropdownEksporProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dropdownStyles, setDropdownStyles] = useState<React.CSSProperties>({});
  const [originClass, setOriginClass] = useState("origin-top-right");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) && 
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', () => setIsOpen(false)); // Close on resize to prevent floating
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', () => setIsOpen(false));
    };
  }, []);

  useEffect(() => {
    if (isOpen && buttonRef.current && dropdownRef.current) {
      const btnRect = buttonRef.current.getBoundingClientRect();
      const dropRect = dropdownRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let top = btnRect.bottom + 8;
      let left = btnRect.right - dropRect.width;
      let origin = "origin-top-right";

      // Check if cuts bottom
      if (top + dropRect.height > viewportHeight && btnRect.top - dropRect.height - 8 > 0) {
        top = btnRect.top - dropRect.height - 8;
        origin = "origin-bottom-right";
      }

      // Check if cuts right (shouldn't if right aligned, but just in case)
      if (left < 16) {
        left = btnRect.left;
        origin = origin.replace("right", "left");
      }

      setOriginClass(origin);
      setDropdownStyles({
        position: 'fixed',
        top: `${top}px`,
        left: `${left}px`,
      });
    }
  }, [isOpen]);

  const handleExport = (type: 'json' | 'csv' | 'txt' | 'doc' | 'pdf' | 'sql') => {
    setIsOpen(false);
    switch(type) {
      case 'json': exportToJSON(data, filename); break;
      case 'csv': exportToCSV(data, filename, columns); break;
      case 'txt': exportToTXT(data, filename, columns); break;
      case 'doc': exportToDOC(data, filename, columns); break;
      case 'pdf': exportToPDF(data, filename, columns, title); break;
      case 'sql': exportToSQL(data, filename); break;
    }
  };

  const options = [
    { type: 'pdf', label: 'Cetak PDF', icon: FileIcon, color: 'text-rose-600' },
    { type: 'csv', label: 'Export CSV', icon: FileSpreadsheet, color: 'text-emerald-600' },
    { type: 'doc', label: 'Export DOCX / MS Word', icon: FileType2, color: 'text-blue-600' },
    { type: 'sql', label: 'Download SQL', icon: Database, color: 'text-indigo-600' },
    { type: 'txt', label: 'Export Text (.txt)', icon: FileText, color: 'text-neutral-600' },
    { type: 'json', label: 'Raw JSON', icon: FileJson, color: 'text-amber-600' },
  ] as const;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 justify-center rounded-xl border border-neutral-200 shadow-sm px-4 py-2.5 bg-white text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
      >
        <Download className="w-4 h-4" /> Export Data
      </button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={dropdownRef}
              style={dropdownStyles}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={cn("w-56 rounded-xl shadow-xl bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-[9999] overflow-hidden border border-neutral-100", originClass)}
            >
              <div className="py-1" role="menu">
                 <div className="px-4 py-2 border-b border-neutral-100 bg-neutral-50/50">
                   <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Pilih Format Unduhan</p>
                 </div>
                 <div className="p-1.5 flex flex-col gap-0.5">
                    {options.map((opt) => (
                      <button
                        key={opt.type}
                        onClick={() => handleExport(opt.type)}
                        className="w-full text-left px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 flex items-center gap-2.5 rounded-lg transition-colors group"
                        role="menuitem"
                      >
                        <opt.icon className={cn("w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity", opt.color)} />
                        {opt.label}
                      </button>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
