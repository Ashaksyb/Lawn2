import { useEffect, useRef } from 'react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4'

const FADE_DURATION = 0.5 // seconds

/**
 * Fullscreen looping video background with a custom manual fade loop.
 *
 * Instead of the browser's abrupt `loop`, we drive opacity ourselves via
 * requestAnimationFrame:
 *   - fade IN over the first 0.5s (opacity 0 → 1)
 *   - fade OUT over the last 0.5s before the end (opacity 1 → 0)
 *   - on `ended`: opacity 0, wait 100ms, reset currentTime, play() again
 * This yields a seamless crossfade at the loop point.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const tick = () => {
      const { currentTime, duration } = video
      if (duration && !Number.isNaN(duration)) {
        let opacity = 1
        if (currentTime < FADE_DURATION) {
          // fade in
          opacity = currentTime / FADE_DURATION
        } else if (currentTime > duration - FADE_DURATION) {
          // fade out
          opacity = Math.max(0, (duration - currentTime) / FADE_DURATION)
        }
        video.style.opacity = String(opacity)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const handleEnded = () => {
      video.style.opacity = '0'
      window.setTimeout(() => {
        video.currentTime = 0
        void video.play().catch(() => {})
      }, 100)
    }

    video.addEventListener('ended', handleEnded)
    void video.play().catch(() => {})
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute z-0" style={{ top: '300px', inset: 'auto 0 0 0' }}>
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        style={{ opacity: 0 }}
        src={VIDEO_URL}
        muted
        playsInline
        autoPlay
        preload="auto"
      />
      {/* Gradient overlays blend the video into the cream page top and bottom. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    </div>
  )
}
