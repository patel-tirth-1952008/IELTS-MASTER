'use client'
import { useEffect, useRef } from 'react'

// Renders a single AdSense display unit *only* when a real ad-slot ID is
// available (passed as a prop or via NEXT_PUBLIC_ADSENSE_DEFAULT_SLOT). With no
// slot it renders nothing, so the page never ships empty <ins> containers —
// in that mode use AdSense "Auto ads" (toggle it on in the dashboard; the
// loader script is already in the root layout) to place ads automatically.
export default function AdBanner({
  dataAdSlot,
  dataAdFormat = 'auto',
  dataFullWidthResponsive = 'true',
  style = {},
}) {
  const rawPubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || 'pub-1383528877741193'
  const clientPubId = rawPubId.startsWith('ca-pub-')
    ? rawPubId
    : 'ca-pub-' + rawPubId.replace('pub-', '')

  const slot = dataAdSlot || process.env.NEXT_PUBLIC_ADSENSE_DEFAULT_SLOT || ''
  const insRef = useRef(null)

  useEffect(() => {
    if (!slot) return
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (err) {
      // Unfill notices before approval / in dev are expected — ignore.
    }
  }, [slot])

  // No configured slot → render nothing (Auto ads handles placement instead).
  if (!slot) return null

  return (
    <aside aria-label="Advertisement" className="w-full text-center overflow-hidden flex justify-center">
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', ...style }}
        data-ad-client={clientPubId}
        data-ad-slot={slot}
        data-ad-format={dataAdFormat}
        data-full-width-responsive={dataFullWidthResponsive}
      />
    </aside>
  )
}
