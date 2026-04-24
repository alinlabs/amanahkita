import React from 'react';
import BagianUtama from './BagianUtama';
import ProfilSekolah from './ProfilSekolah';
import StatistikSekolah from './StatistikSekolah';
import FasilitasEkstra from './FasilitasEkstra';
import PortalMasukAmanah from './PortalMasukAmanah';
import SEO from '../../komponen/SEO';

export default function LandingPage() {
  return (
    <div className="flex flex-col w-full">
      <SEO 
        title="Beranda" 
        description="Selamat datang di Portal AMANAH MTs Salafiyah. Inovasi digital absensi real-time berbasis RFID untuk peserta didik MTs Salafiyah."
      />
      <BagianUtama />
      <StatistikSekolah />
      <ProfilSekolah />
      <FasilitasEkstra />
      <PortalMasukAmanah />
    </div>
  );
}


