"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
    interface Window {
        atOptions?: any;
        atAsyncOptions?: any;
    }
}

export default function AdBanner() {

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.atAsyncOptions) {
        (window.atAsyncOptions = window.atAsyncOptions || []).push({
            'key': '915e75d313ada4b166ff17273c67d3d3',
            'format': 'js',
            'async': true,
            'container': 'container-915e75d313ada4b166ff17273c67d3d3',
            'params': {}
        });
      }
    } catch (e) {
      console.error("Ad script error", e);
    }
  }, []);

  return (
    <>
      <Script
        id="ad-script-loader"
        strategy="afterInteractive"
        src="https://www.effectivecreativeformat.com/915e75d313ada4b166ff17273c67d3d3/invoke.js"
      />
      <div id="container-915e75d313ada4b166ff17273c67d3d3" className="flex justify-center my-4"></div>
    </>
  );
}
