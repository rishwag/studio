"use client";

import { useEffect, useRef } from "react";

export default function AdBanner() {
  const adContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (adContainerRef.current && adContainerRef.current.children.length === 0) {
      const script = document.createElement("script");
      script.async = true;
      script.setAttribute("data-cfasync", "false");
      script.src = "https://pl28353965.effectivegatecpm.com/915e75d313ada4b166ff17273c67d3d3/invoke.js";
      
      const adContainer = document.createElement('div');
      adContainer.id = "container-915e75d313ada4b166ff17273c67d3d3";

      adContainerRef.current.appendChild(script);
      adContainerRef.current.appendChild(adContainer);
    }
  }, []);

  return (
    <div ref={adContainerRef} className="flex justify-center my-4"></div>
  );
}
