import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
}

export function PageSEO({ title, description }: PageSEOProps) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
