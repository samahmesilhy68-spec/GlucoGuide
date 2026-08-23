import { useEffect } from 'react';

interface DocumentMeta {
  title?: string;
  description?: string;
  /** Open Graph / Twitter card image URL. */
  image?: string;
}

const DEFAULT_TITLE = 'GlucoGuide — AI Diabetes Risk Prediction for Clinicians';
const DEFAULT_DESCRIPTION =
  'GlucoGuide is a clinical decision-support platform that predicts Type 2 diabetes risk with an XGBoost model, generates medical recommendations, and gives clinicians a real-time patient dashboard.';

/** Sets document title + meta tags per route. Resets to defaults on unmount. */
export function useDocumentMeta({ title, description, image }: DocumentMeta) {
  useEffect(() => {
    if (title) document.title = title;

    const setMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    const desc = description ?? DEFAULT_DESCRIPTION;
    setMeta('description', desc);
    setMeta('og:title', title ?? DEFAULT_TITLE, 'property');
    setMeta('og:description', desc, 'property');
    setMeta('twitter:title', title ?? DEFAULT_TITLE);
    setMeta('twitter:description', desc);
    if (image) {
      setMeta('og:image', image, 'property');
      setMeta('twitter:image', image);
    }

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description, image]);
}
