const fs = require('fs');

const webVitalsCode = `"use client";
import { useEffect } from "react";

export function WebVitals() {
  useEffect(() => {
    if (typeof window === "undefined" || !("PerformanceObserver" in window)) return;

    try {
      const sendMetric = (name, value) => {
        if (navigator.sendBeacon) {
          const body = JSON.stringify({
            event: "web-vitals",
            name,
            value: Math.round(value),
            url: window.location.pathname
          });
          navigator.sendBeacon("/api/analytics", body);
        }
      };

      // Measure LCP (Largest Contentful Paint)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) sendMetric("LCP", lastEntry.startTime);
      });
      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });

      // Measure CLS (Cumulative Layout Shift)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) clsValue += entry.value;
        }
        sendMetric("CLS", clsValue * 1000);
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });

      // Measure FID / INP (First Input Delay)
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          sendMetric("FID", entry.processingStart - entry.startTime);
        }
      });
      fidObserver.observe({ type: "first-input", buffered: true });

    } catch (e) {
      // Fallback for browsers with partial PerformanceObserver support
    }
  }, []);

  return null;
}
`;

fs.writeFileSync('src/components/WebVitals.js', webVitalsCode, 'utf8');
console.log(' ✅ Replaced src/components/WebVitals.js with native client-side telemetry');

