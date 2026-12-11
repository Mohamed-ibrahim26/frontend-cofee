import { useState } from 'react'

/**
 * Official logo slot. Drop the approved asset at public/brand/logo-mark.svg.
 * Until it exists we render the wordmark only. The mark is never redrawn.
 */
export function Logo({ size = 32 }: { size?: number }) {
  // `missing` becomes true if /brand/logo-mark.svg cannot be loaded, so only the wordmark text is shown.
  const [missing, setMissing] = useState(false)
  return (
    <span className="inline-flex items-center gap-2.5">
      {!missing && <img src="/brand/logo-mark.svg" alt="" width={size} height={size} onError={() => setMissing(true)} />}
      <span className="font-heading text-xl font-semibold tracking-tight">Coffee Corner</span>
    </span>
  )
}
