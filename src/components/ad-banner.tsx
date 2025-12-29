"use client";

import { useEffect, useRef } from 'react';

const AdBanner = () => {
  const adContainerRef = useRef<HTMLDivElement>(null);
  const scriptInjectedRef = useRef(false);

  useEffect(() => {
    if (adContainerRef.current && !scriptInjectedRef.current) {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        atOptions = {
          'key' : '915e75d313ada4b166ff17273c67d3d3',
          'format' : 'iframe',
          'height' : 50,
          'width' : 320,
          'params' : {}
        };
      `;
      adContainerRef.current.appendChild(script);

      const adScript = document.createElement('script');
      adScript.async = true;
      adScript.src = '//www.effectivecreativeformat.com/915e75d313ada4b166ff17273c67d3d3/invoke.js';
      adContainerRef.current.appendChild(adScript);

      scriptInjectedRef.current = true;
    }
  }, []);

  return <div className="flex justify-center py-2" ref={adContainerRef} />;
};

export default AdBanner;
