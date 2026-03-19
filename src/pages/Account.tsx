import { useState } from 'react';
import { type Lang } from '@/lib/i18n';
import AuthSection from '@/components/AuthSection';

const Account = () => {
  const [lang] = useState<Lang>('fr');

  return (
    <div className="min-h-screen grain-overlay">
      <AuthSection lang={lang} />
    </div>
  );
};

export default Account;
