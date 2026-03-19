import { useState } from 'react';
import { type Lang } from '@/lib/i18n';
import GallerySection from '@/components/GallerySection';

const Gallery = () => {
  const [lang] = useState<Lang>('fr');

  return (
    <div className="min-h-screen grain-overlay">
      <GallerySection lang={lang} />
    </div>
  );
};

export default Gallery;
