import { useState } from 'react';
import { type Lang } from '@/lib/i18n';
import SearchSection from '@/components/SearchSection';

const Search = () => {
  const [lang] = useState<Lang>('fr');

  return (
    <div className="min-h-screen grain-overlay">
      <SearchSection lang={lang} />
    </div>
  );
};

export default Search;
