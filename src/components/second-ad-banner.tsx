'use client';

import { useEffect, useRef } from 'react';

const SecondAdBanner = () => {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (adRef.current && adRef.current.children.length === 0) {
      const configScript = document.createElement('script');
      configScript.innerHTML = `
        atOptions = {
          'key' : '48a300b6b5aa8f7557f76844c5c8309b',
          'format' : 'iframe',
          'height' : 250,
          'width' : 300,
          'params' : {}
        };
      `;
      
      const invokeScript = document.createElement('script');
      invokeScript.src = 'https://www.highperformanceformat.com/48a300b6b5aa8f7557f76844c5c8309b/invoke.js';
      invokeScript.async = true;

      adRef.current.appendChild(configScript);
      adRef.current.appendChild(invokeScript);
    }
  }, []);

  return <div ref={adRef} className="my-4 flex justify-center"></div>;
};

export default SecondAdBanner;
