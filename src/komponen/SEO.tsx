import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  name?: string;
  type?: string;
  url?: string;
  image?: string;
}

export default function SEO({
  title = 'Portal AMANAH | MTs Salafiyah',
  description = 'Aplikasi Monitoring Absensi & Nilai Aktivitas Harian (AMANAH). Inovasi digital MTs Salafiyah untuk mendata kehadiran siswa secara real-time terintegrasi teknologi RFID.',
  name = 'MTs Salafiyah',
  type = 'website',
  url = 'https://mts-salafiyah-amanah.web.app/',
  image = 'https://mts-salafiyah-amanah.web.app/images/metatag.jpeg',
}: SEOProps) {
  const pageTitle = title === 'Portal AMANAH | MTs Salafiyah' ? title : `${title} | MTs Salafiyah`;
  
  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{pageTitle}</title>
      <meta name='description' content={description} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={url} />
      
      {/* Facebook tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={name} />
      
      {/* Twitter tags */}
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content={type === 'article' ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
