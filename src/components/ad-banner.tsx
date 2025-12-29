'use client';

import { useEffect } from 'react';

const AdBanner = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.dataset.cfasync = 'false';
    script.src = 'https://pl28353965.effectivegatecpm.com/915e75d313ada4b166ff17273c67d3d3/invoke.js';
    
    const container = document.getElementById('container-915e75d313ada4b166ff17273c67d3d3');
    if (container) {
      container.appendChild(script);
    }

    return () => {
      if (container && container.contains(script)) {
        container.removeChild(script);
      }
    };
  }, []);

  return <div id="container-915e75d313ada4b166ff17273c67d3d3" className="my-4"></div>;
};

export default AdBanner;
