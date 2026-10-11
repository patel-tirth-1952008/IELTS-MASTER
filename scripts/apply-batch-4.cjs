const fs = require('fs');
const path = require('path');

function write(p, content) {
  const dir = path.dirname(p);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
  console.log(' ✅ Written: ' + p);
}

// 1. WebVitals component
write('src/components/WebVitals.js', `"use client";
import { useReportWebVitals } from "next/navigation";

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Tracks web-vitals: onLCP, onCLS, INP, TTFB, FID
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const body = JSON.stringify({
        event: "web-vitals",
        name: metric.name,
        value: metric.value,
        id: metric.id,
        label: metric.label
      });
      navigator.sendBeacon("/api/analytics", body);
    }
  });
  return null;
}
`);

// 2. Update layout.js to mount WebVitals
const layoutPath = 'src/app/layout.js';
if (fs.existsSync(layoutPath)) {
  let layoutCode = fs.readFileSync(layoutPath, 'utf8');

  if (!layoutCode.includes('WebVitals')) {
    layoutCode = layoutCode.replace(
      'import BackToTop from "@/components/BackToTop";',
      'import BackToTop from "@/components/BackToTop";\nimport { WebVitals } from "@/components/WebVitals";'
    );

    layoutCode = layoutCode.replace(
      '<BackToTop />',
      '<BackToTop />\n          <WebVitals />'
    );

    fs.writeFileSync(layoutPath, layoutCode, 'utf8');
    console.log(' ✅ Updated: src/app/layout.js with WebVitals tracking');
  }
}

console.log('\n✅ Batch 4 Complete! Re-running Mega Audit now...\n');
