import { useEffect } from 'react';
import { companyConfig } from '@/config/companyConfig';

interface SeoMetaOptions {
  title: string;
  description: string;
  path?: string;
}

export function useDocumentTitle({ title, description, path = '' }: SeoMetaOptions) {
  useEffect(() => {
    const fullTitle = title
      ? `${companyConfig.company.name} | ${title}`
      : companyConfig.company.name;
    document.title = fullTitle;

    const updateMeta = (selector: string, attribute: string, key: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);

    const baseUrl = companyConfig.integrations.canonicalBaseUrl.replace(/\/$/, '');
    const normalizedPath = path ? (path.startsWith('/') ? path : `/${path}`) : '/';
    const canonicalHref = `${baseUrl}${normalizedPath}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  }, [title, description, path]);
}
