import { useState } from 'react';
import { type Lang } from '@/lib/i18n';
import BlogSection from '@/components/BlogSection';

const Blog = () => {
  const [lang] = useState<Lang>('fr');

  return (
    <div className="min-h-screen grain-overlay">
      <BlogSection lang={lang} />
    </div>
  );
};

export default Blog;
