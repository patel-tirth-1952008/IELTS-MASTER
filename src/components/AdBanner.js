'use client'
import { useEffect } from 'react'

export default function AdBanner({ dataAdSlot, dataAdFormat = 'auto', dataFullWidthResponsive = 'true', style = {} }) {
  const rawPubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || 'pub-1383528877741193'
  const clientPubId = rawPubId.startsWith('ca-pub-') ? rawPubId : 'ca-pub-' + rawPubId.replace('pub-', '')

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        (window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (err) {
      // Suppress unfill notices during development or before approval
    }
  }, [])

  return (
    <aside aria-label="Advertisement" className="w-full text-center overflow-hidden flex justify-center">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', ...style }}
        data-ad-client={clientPubId}
        data-ad-slot={dataAdSlot || ''}
        data-ad-format={dataAdFormat}
        data-full-width-responsive={dataFullWidthResponsive}
      />
    </aside>
  )
}
