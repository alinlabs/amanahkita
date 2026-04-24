/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import PemuatHalaman from './komponen/antarmuka/PemuatHalaman';

// Tata Letak tetap dimuat langsung karena dipakai sebagai pembungkus root
import TataLetakPublik from './tataletak/TataLetakPublik';
import TataLetakResponsif from './tataletak/TataLetakResponsif';

/** 
 * LAZY LOADING RUTING UNTUK OPTIMASI PERFORMA 
 * Setiap page akan dimuat secara terpisah saat dibutuhkan
 */
const LandingPage = React.lazy(() => import('./halaman/beranda/index'));
const Pendaftaran = React.lazy(() => import('./halaman/pendaftaran/index'));
const HalamanMasuk = React.lazy(() => import('./halaman/autentikasi/HalamanMasuk'));

// Halaman Admin
const DasborAdmin = React.lazy(() => import('./halaman/admin/DasborAdmin'));
const DataSiswa = React.lazy(() => import('./halaman/admin/data-induk/DataSiswa'));
const DataMapel = React.lazy(() => import('./halaman/admin/data-induk/DataMapel'));
const DataJadwal = React.lazy(() => import('./halaman/admin/data-induk/DataJadwal'));
const AbsensiAdmin = React.lazy(() => import('./halaman/admin/AbsensiAdmin'));

// Halaman Guru
const DasborGuru = React.lazy(() => import('./halaman/guru/DasborGuru'));
const CekAbsenKelas = React.lazy(() => import('./halaman/guru/CekAbsenKelas'));

// Halaman Info Tersembunyi
const InfoSistem = React.lazy(() => import('./halaman/tersembunyi/InfoSistem'));
const InfoPengembang = React.lazy(() => import('./halaman/tersembunyi/InfoPengembang'));
const Info = React.lazy(() => import('./halaman/tersembunyi/Info'));

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PemuatHalaman />}>
          <Routes>
            {/* Rute Publik di bawah TataLetakPublik (yang memiliki header/footer) */}
            <Route element={<TataLetakPublik />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pendaftaran" element={<Pendaftaran />} />
              
              {/* Rute Info Tersembunyi */}
              <Route path="/sistem" element={<InfoSistem />} />
              <Route path="/developer" element={<InfoPengembang />} />
            </Route>

            {/* Rute Autentikasi & Hantu */}
            <Route path="/auth" element={<HalamanMasuk />} />
            <Route path="/info" element={<Info />} />

            {/* Rute Dasbor ADMIN */}
            <Route path="/dash/admin" element={<TataLetakResponsif />}>
              <Route index element={<DasborAdmin />} />
              <Route path="siswa" element={<DataSiswa />} />
              <Route path="mapel" element={<DataMapel />} />
              <Route path="jadwal" element={<DataJadwal />} />
              <Route path="absensi" element={<AbsensiAdmin />} />
            </Route>

            {/* Rute Dasbor GURU */}
            <Route path="/dash/guru" element={<TataLetakResponsif />}>
              <Route index element={<DasborGuru />} />
              <Route path="absen" element={<CekAbsenKelas />} />
            </Route>

          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}



