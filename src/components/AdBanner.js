'use client';
import { useEffect } from 'react';

export default function AdBanner({ dataAdSlot, dataAdFormat = 'auto', dataFullWidthResponsive = 'true', style = {} }) {
  const rawPubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || 'pub-1383528877741193';
  const clientPubId = rawPubId.startsWith('ca-pub-') ? rawPubId : 'ca-pub-' + rawPubId.replace('pub-', '');

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error('AdSense display error:', err);
    }
  }, []);

  return (
    <div className="my-6 text-center overflow-hidden min-h-[90px] flex items-center justify-center bg-[#F7F3E9] rounded-xl border border-[#EBE3D5] p-2">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', ...style }}
        data-ad-client={clientPubId}
        data-ad-slot={dataAdSlot || ''}
        data-ad-format={dataAdFormat}
        data-full-width-responsive={dataFullWidthResponsive}
      />
    </div>
  );
}
