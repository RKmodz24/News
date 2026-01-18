'use client';

import AdPlaceholder from '@/components/ad-placeholder';
import { useEffect, useState } from 'react';

// A simple sanitizer - in a real app, use a library like DOMPurify
const sanitizeHtml = (htmlString: string): string => {
  if (typeof window === 'undefined') return htmlString; // Cannot sanitize on server
  const div = document.createElement('div');
  div.innerHTML = htmlString;
  
  // A very basic example of removing script tags
  const scripts = div.querySelectorAll('script');
  scripts.forEach(script => script.remove());

  return div.innerHTML;
};


export default function PostContent({ content }: { content: string }) {
  const [sanitizedContent, setSanitizedContent] = useState('');

  useEffect(() => {
    setSanitizedContent(sanitizeHtml(content));
  }, [content]);

  // Insert ad placeholder after the first few paragraphs
  const contentParts = sanitizedContent.split('</p>');
  const adIndex = 2; // Insert ad after the 2nd paragraph

  const contentWithAd =
    contentParts.length > adIndex
      ? [
          ...contentParts.slice(0, adIndex),
          '</p><div id="ad-placeholder-wrapper"></div>',
          ...contentParts.slice(adIndex),
        ].join('</p>')
      : sanitizedContent;

  return (
    <>
      <div
        className="prose dark:prose-invert max-w-none text-lg leading-relaxed"
        dangerouslySetInnerHTML={{ __html: contentWithAd }}
      />
      {typeof window !== 'undefined' && contentParts.length > adIndex &&
        // Using a portal-like approach to inject the React component
        (document.getElementById('ad-placeholder-wrapper') ? 
          require('react-dom').createPortal(
            <div className="my-8">
              <AdPlaceholder height="250px" />
            </div>,
            document.getElementById('ad-placeholder-wrapper')!
          ) : null)
      }
    </>
  );
}
