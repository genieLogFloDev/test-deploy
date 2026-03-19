import { useState } from 'react';
import { type Lang } from '@/lib/i18n';
import MapSection from '@/components/MapSection';

const Map = () => {
  const [lang] = useState<Lang>('fr');

  return (
    <div className="min-h-screen grain-overlay">
      <MapSection lang={lang} />
    </div>
  );
};

export default Map;
