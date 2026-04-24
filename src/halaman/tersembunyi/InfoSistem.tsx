import React, { useState } from 'react';
import { 
  Code2, Server, Database, Layers, Cpu, CodeXml, LayoutTemplate, Zap, 
  Key, Network, Terminal, DatabaseBackup, ArrowRight, Braces, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function InfoSistem() {
  const [activeTab, setActiveTab] = useState<'stack' | 'database' | 'code'>('stack');

  const technologies = [
    {
      category: 'Frontend Core',
      icon: <LayoutTemplate className="w-6 h-6 text-blue-500" />,
      items: [
        { name: 'React 19', desc: 'Library UI modern berbasis komponen untuk membangun user interface yang interaktif.' },
        { name: 'TypeScript', desc: 'Superset JavaScript penambah tipe statis untuk kode yang lebih aman dan terstruktur.' },
        { name: 'Vite', desc: 'Build tool masa depan yang sangat cepat dengan Cold Start yang instan.' }
      ]
    },
    {
      category: 'Styling & Animation',
      icon: <Zap className="w-6 h-6 text-emerald-500" />,
      items: [
        { name: 'Tailwind CSS v4', desc: 'Framework CSS utility-first untuk styling yang konkrit, konsisten, dan scalable.' },
        { name: 'Motion (Framer)', desc: 'Library animasi tingkat lanjut untuk transisi layout yang seamless dan interaktif.' },
        { name: 'Lucide React', desc: 'Koleksi icon SVG yang bersih, konsisten, dan di-render sangat ringan.' }
      ]
    },
    {
      category: 'Simulasi Data Luring',
      icon: <Database className="w-6 h-6 text-purple-500" />,
      items: [
        { name: 'JSON Parsing', desc: 'Sistem sementara menggunakan sistem file JSON (public/data/*.json) agar aplikasi dapat direview luring.' },
        { name: 'Local State', desc: 'Pengelolaan state lokal menggunakan ekosistem React Hooks (useState, useEffect, useMemo).' },
      ]
    },
    {
      category: 'Arsitektur Routing',
      icon: <Server className="w-6 h-6 text-orange-500" />,
      items: [
        { name: 'React Router', desc: 'Routing sistem aplikasi dengan pendekatan Single Page Application (SPA), tidak ada reload.' },
        { name: 'Private & Public Layout', desc: 'Isolasi layout antara sesi User/Admin (Private) dan sesi Publik (Landing Page).' }
      ]
    }
  ];

  const slideUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 pb-16 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial="hidden" animate="show" variants={slideUp}
          className="text-center mb-10"
        >
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 block">
            Informasi Sistem & Materi Edukasi (Halaman Tersembunyi)
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-neutral-900 tracking-tight mb-6">
            Edukasi Arsitektur & Teknologi
          </h1>
          <p className="text-neutral-500 font-medium max-w-3xl mx-auto text-lg leading-relaxed">
            Halaman ini didedikasikan untuk pembelajaran. Menjelaskan secara teknis tumpukan teknologi, 
            perencanaan migrasi ke database SQL, serta best practice dalam implementasi antarmuka dan fetching data.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'stack', label: 'Tech Stack', icon: <Layers className="w-4 h-4" /> },
            { id: 'database', label: 'Database & SQL Planner', icon: <DatabaseBackup className="w-4 h-4" /> },
            { id: 'code', label: 'Edukasi Coding & Logika', icon: <CodeXml className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 border
                ${activeTab === tab.id 
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20' 
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'stack' && (
            <motion.div 
              key="stack"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              className="grid md:grid-cols-2 gap-6 lg:gap-8"
            >
              {technologies.map((tech, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 border border-neutral-200/60 shadow-sm">
                  <div className="flex items-center gap-4 mb-8 pb-4 border-b border-neutral-100">
                    <div className="w-12 h-12 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center">
                      {tech.icon}
                    </div>
                    <h2 className="text-xl font-bold text-neutral-900 tracking-tight">{tech.category}</h2>
                  </div>
                  <div className="flex flex-col gap-6">
                    {tech.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex flex-col gap-1.5">
                        <h3 className="text-[16px] font-bold text-neutral-800 tracking-tight flex items-center gap-2">
                           <Cpu className="w-4 h-4 text-emerald-600" />
                           {item.name}
                        </h3>
                        <p className="text-[14px] text-neutral-500 font-medium leading-relaxed pl-6 border-l-2 border-neutral-100 ml-2">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'database' && (
            <motion.div 
              key="database"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-neutral-200/60 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mt-20 -mr-20" />
                
                <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight mb-4 flex items-center gap-3">
                  <DatabaseBackup className="w-7 h-7 text-blue-600" /> Migrasi ke Database SQL (Terencana)
                </h2>
                <p className="text-neutral-600 font-medium leading-relaxed mb-8 max-w-3xl">
                  Saat ini, aplikasi berjalan menggunakan simulasi JSON. Nantinya, sistem akan bermigrasi 
                  ke <b>Database Relasional SQL (seperti MySQL atau PostgreSQL)</b> untuk integritas data yang solid. 
                  Berikut adalah gambaran teknis kardinalitas (hubungan/relasi antar tabel) dan desain Skema Database yang akan digunakan.
                </p>

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Edukasi Konsep SQL */}
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                      <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <Key className="w-5 h-5 text-amber-500" /> Primary Key (PK) & Foreign Key (FK)
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed mb-3">
                        <b>Primary Key</b> adalah identitas unik dari setiap data dalam satu tabel (contoh: <code>NISN</code> untuk tabel Siswa). Tidak boleh ada data yang memiliki PK sama.
                        <br/><br/>
                        <b>Foreign Key</b> adalah sebuah kolom di tabel yang merujuk pada Primary Key di tabel lain, menciptakan <i>"Relation"</i> atau Relasi yang mengamankan validasi data (contoh: kolom <code>kelas_id</code> pada tabel Siswa menunjuk ke tabel Kelas).
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-blue-50 border border-blue-100">
                      <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                        <Network className="w-5 h-5 text-blue-600" /> Relasi Tabel (Relationships)
                      </h4>
                      <ul className="text-sm text-blue-800 space-y-2 list-disc list-inside">
                        <li><b>1-to-Many (1:N):</b> Satu Kelas memiliki Banyak Siswa.</li>
                        <li><b>1-to-Many (1:N):</b> Satu Siswa memiliki Banyak Record Absensi.</li>
                        <li><b>1-to-1 (1:1):</b> Satu RFID Card (UID) hanya menunjuk pada Satu Siswa (Unique).</li>
                      </ul>
                    </div>
                  </div>

                  {/* Schema Preview */}
                  <div className="bg-neutral-900 rounded-2xl p-5 border border-neutral-800 font-mono text-sm overflow-x-auto relative shadow-inner">
                    <div className="absolute top-0 right-0 px-3 py-1 bg-neutral-800 text-neutral-400 text-xs rounded-bl-lg font-sans font-bold">SQL Schema Snippet</div>
                    <pre className="text-neutral-300 mt-4 leading-relaxed whitespace-pre-wrap">
<span className="text-pink-400">CREATE TABLE</span> <span className="text-amber-300">siswa</span> {'{'}
  <span className="text-blue-300">nisn</span> VARCHAR(20) <span className="text-purple-400">PRIMARY KEY</span>,
  <span className="text-blue-300">rfid_uid</span> VARCHAR(50) <span className="text-purple-400">UNIQUE</span>,
  <span className="text-blue-300">nama_lengkap</span> VARCHAR(100) <span className="text-pink-400">NOT NULL</span>,
  <span className="text-blue-300">kelas_id</span> INT,
  <span className="text-pink-400">FOREIGN KEY</span> (kelas_id) <span className="text-pink-400">REFERENCES</span> <span className="text-amber-300">kelas</span>(id)
{'}'};

<span className="text-pink-400">CREATE TABLE</span> <span className="text-amber-300">absensi</span> {'{'}
  <span className="text-blue-300">id</span> INT <span className="text-pink-400">AUTO_INCREMENT</span> <span className="text-purple-400">PRIMARY KEY</span>,
  <span className="text-blue-300">siswa_nisn</span> VARCHAR(20),
  <span className="text-blue-300">status</span> ENUM('Hadir', 'Izin', 'Sakit', 'Alpha'),
  <span className="text-blue-300">waktu_scan</span> TIMESTAMP <span className="text-pink-400">DEFAULT</span> <span className="text-emerald-400">CURRENT_TIMESTAMP</span>,
  <span className="text-pink-400">FOREIGN KEY</span> (siswa_nisn) <span className="text-pink-400">REFERENCES</span> <span className="text-amber-300">siswa</span>(nisn)
{'}'};</pre>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'code' && (
            <motion.div 
              key="code"
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-neutral-200/60 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mt-20 -mr-20" />
                
                <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight mb-4 flex items-center gap-3">
                  <Terminal className="w-7 h-7 text-emerald-600" /> Implementasi Teknis & Code Flow
                </h2>
                <p className="text-neutral-600 font-medium leading-relaxed mb-8 max-w-3xl">
                  Memahami alur kerja eksekusi program sangat penting. Di bawah ini adalah pemaparan edukatif tentang bagaimana 
                  React melakukan <i>Fetching Data</i> ke backend (API) serta bagaimana mengelola UI State secara asynchronus.
                </p>

                {/* Example 1 */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs">1</span>
                    Fetching Data: Integrasi API
                  </h3>
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <p className="text-sm text-neutral-600 leading-relaxed bg-neutral-50 p-5 rounded-2xl border border-neutral-100">
                      Sesuai standar antarmuka modern, interaksi dengan SQL Database di sisi server tidak dilakukan secara langsung, 
                      melainkan difasilitasi oleh <b>REST API / Backend (PHP/NodeJS)</b>. React akan mengirim permintaan <code>GET/POST</code>
                      menggunakan alat seperti <code>fetch()</code> atau <code>axios</code>, yang diwadahi oleh <i>Hook</i> bernama <code>useEffect</code> 
                      agar dipanggil saat komponen pertama kali dirender.
                      <br/><br/>
                      Proses ini sifatnya <i>Asynchronous</i>, artinya UI tidak membeku selama data sedang dijemput. Itulah kenapa kita selalu 
                      membuat state <code>loading</code> untuk memberikan umpan balik (feedback) visual pada pengguna.
                    </p>
                    <div className="bg-[#1e1e1e] rounded-2xl p-5 border border-neutral-800 font-mono text-[13px] overflow-x-auto shadow-inner">
                      <pre className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
<span className="text-blue-400">const</span> [<span className="text-blue-300">dataSiswa</span>, <span className="text-emerald-300">setDataSiswa</span>] = <span className="text-amber-200">useState</span>([]);
<span className="text-blue-400">const</span> [<span className="text-blue-300">isLoading</span>, <span className="text-emerald-300">setIsLoading</span>] = <span className="text-amber-200">useState</span>(<span className="text-amber-400">true</span>);

<span className="text-amber-200">useEffect</span>(() =&gt; {'{'}
  <span className="text-blue-400">const</span> <span className="text-amber-200">fetchData</span> = <span className="text-blue-400">async</span> () =&gt; {'{'}
    <span className="text-pink-400">try</span> {'{'}
      <span className="text-blue-400">const</span> res = <span className="text-pink-400">await</span> <span className="text-amber-200">fetch</span>(<span className="text-emerald-300">'/api/get_siswa.php'</span>);
      <span className="text-blue-400">const</span> json = <span className="text-pink-400">await</span> res.<span className="text-amber-200">json</span>();
      <span className="text-emerald-300">setDataSiswa</span>(json.data);
    {'}'} <span className="text-pink-400">catch</span>(error) {'{'}
      <span className="text-blue-300">console</span>.<span className="text-amber-200">error</span>(<span className="text-emerald-300">"Gagal get data!"</span>);
    {'}'} <span className="text-pink-400">finally</span> {'{'}
      <span className="text-emerald-300">setIsLoading</span>(<span className="text-amber-400">false</span>); // <span className="text-slate-500">Stop loading UI</span>
    {'}'}
  {'}'};
  
  <span className="text-amber-200">fetchData</span>();
{'}'}, []); <span className="text-slate-500">// Array kosong = eksekusi 1x saat load</span>
</pre>
                    </div>
                  </div>
                </div>

                {/* Example 2 */}
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs">2</span>
                    Post Data & Parameter (Kasus: Menyimpan Absensi via RFID)
                  </h3>
                  <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <p className="text-sm text-neutral-600 leading-relaxed bg-neutral-50 p-5 rounded-2xl border border-neutral-100">
                      Ketika sensor mengirim data RFID UID, atau Admin mengubah form, payload/data tersebut kemudian 
                      dikirimkan kembali menggunakan <code>POST</code>.
                      Sistem <i>Backend</i> nantinya akan mencerna payload ini, memvalidasi apakah UID terdaftar, dan melakukan perintah SQL seperti 
                      <code>INSERT INTO absensi ...</code>. Jika sukses, ia akan merestore status <code>200 OK</code> untuk memberikan sinyal 
                      sukses ke UI React kita.
                    </p>
                    <div className="bg-[#1e1e1e] rounded-2xl p-5 border border-neutral-800 font-mono text-[13px] overflow-x-auto shadow-inner">
                      <pre className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
<span className="text-blue-400">const</span> <span className="text-amber-200">simpanAbsensi</span> = <span className="text-blue-400">async</span> (<span className="text-blue-300">rfid_uid</span>) =&gt; {'{'}
  <span className="text-blue-400">const</span> response = <span className="text-pink-400">await</span> <span className="text-amber-200">fetch</span>(<span className="text-emerald-300">'/api/absen.php'</span>, {'{'}
    method: <span className="text-emerald-300">'POST'</span>,
    headers: {'{'}
      <span className="text-emerald-300">'Content-Type'</span>: <span className="text-emerald-300">'application/json'</span>
    {'}'},
    body: <span className="text-blue-300">JSON</span>.<span className="text-amber-200">stringify</span>({'{'} rfid_uid {'}'})
  {'}'});
  
  <span className="text-blue-400">const</span> result = <span className="text-pink-400">await</span> response.<span className="text-amber-200">json</span>();
  <span className="text-pink-400">if</span>(result.success) {'{'}
    <span className="text-amber-200">alert</span>(<span className="text-emerald-300">"Berhasil Disimpan!"</span>);
  {'}'}
{'}'};
</pre>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

