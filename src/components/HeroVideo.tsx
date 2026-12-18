"use client";

import { useEffect, useRef, useState } from 'react';

interface HeroVideoProps {
  onUpdate: (currentTime: number, duration: number, progress: number) => void;
  scrollContainerRef: React.RefObject<HTMLElement | null>;
}

export default function HeroVideo({ onUpdate, scrollContainerRef }: HeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastSeekRef = useRef(-1);
  const lastSeekAtRef = useRef(0);
  const pendingSeekTimeRef = useRef(-1);
  const pendingSeekAtRef = useRef(0);
  const mobileSeekPendingRef = useRef(false);
  const lastPresentedTimeRef = useRef(-1);
  const durationRef = useRef(0);
  const readyRef = useRef(false);
  const mobileViewportRef = useRef(false);
  const fallbackPlayingRef = useRef(false);
  const slowSeekCountRef = useRef(0);
  const slowSeekAtRef = useRef(0);
  const lastProgressEventRef = useRef(-1);
  const frameRef = useRef<number | null>(null);
  const onUpdateRef = useRef(onUpdate);
  const [showPlaybackFallback, setShowPlaybackFallback] = useState(false);
  const [fallbackPlaying, setFallbackPlaying] = useState(false);
  const [showMobilePoster, setShowMobilePoster] = useState(true);
  useEffect(() => {
    onUpdateRef.current = onUpdate;
  }, [onUpdate]);

  const handleMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;

    durationRef.current = video.duration;
    readyRef.current = true;
    slowSeekCountRef.current = 0;
  };

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767.98px)');
    const updateViewportMode = () => {
      mobileViewportRef.current = mobileQuery.matches;
    };
    updateViewportMode();
    mobileQuery.addEventListener('change', updateViewportMode);

    const loadedVideo = videoRef.current;
    if (loadedVideo && loadedVideo.readyState >= HTMLMediaElement.HAVE_METADATA && Number.isFinite(loadedVideo.duration) && loadedVideo.duration > 0) {
      durationRef.current = loadedVideo.duration;
      readyRef.current = true;
      if (loadedVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && mobileQuery.matches) {
        setShowMobilePoster(false);
      }
    }

    let videoFrameCallbackId: number | null = null;
    const watchPresentedFrames = () => {
      if (!loadedVideo?.requestVideoFrameCallback) return;
      videoFrameCallbackId = loadedVideo.requestVideoFrameCallback((_now, metadata) => {
        lastPresentedTimeRef.current = metadata.mediaTime;
        if (mobileSeekPendingRef.current && Math.abs(metadata.mediaTime - loadedVideo.currentTime) < 0.05) {
          mobileSeekPendingRef.current = false;
          pendingSeekTimeRef.current = -1;
          pendingSeekAtRef.current = 0;
        }
        watchPresentedFrames();
      });
    };
    watchPresentedFrames();

    const updateTargetProgress = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const stage = mobileViewportRef.current
        ? container.querySelector<HTMLElement>(".mobile-strategy-stage")
        : null;
      const viewportHeight = stage?.getBoundingClientRect().height ?? window.innerHeight;
      const scrollDistance = Math.max(rect.height - viewportHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollDistance));
      targetProgressRef.current = progress;
    };

    let mobileDecoderUnlocked = false;
    let mobileDecoderUnlockPending = false;
    const unlockMobileDecoder = () => {
      if (mobileDecoderUnlocked || mobileDecoderUnlockPending || !mobileQuery.matches || !loadedVideo || loadedVideo.readyState < HTMLMediaElement.HAVE_METADATA) return;
      mobileDecoderUnlockPending = true;
      // iOS Safari can expose metadata while keeping a paused video decoder
      // dormant. A muted play/pause handshake from the user's scroll gesture
      // primes it so subsequent currentTime seeks can present frames.
      loadedVideo.muted = true;
      void loadedVideo.play().then(() => {
        loadedVideo.pause();
        mobileDecoderUnlocked = true;
        mobileDecoderUnlockPending = false;
        updateTargetProgress();
      }).catch((e) => {
        console.error("Failed to prime mobile video:", e);
        mobileDecoderUnlockPending = false;
        setShowPlaybackFallback(true);
      });
    };
    // Keep retrying on real gestures. Safari can fire the first touch before
    // metadata has arrived, so a one-shot listener can miss its only chance.
    window.addEventListener('touchstart', unlockMobileDecoder, { passive: true });
    window.addEventListener('click', unlockMobileDecoder, { passive: true });
    window.addEventListener('scroll', unlockMobileDecoder, { passive: true });

    window.addEventListener('scroll', updateTargetProgress, { passive: true });
    window.addEventListener('resize', updateTargetProgress);
    updateTargetProgress();

    const tick = () => {
      updateTargetProgress();

      const video = videoRef.current;
      if (video && readyRef.current && durationRef.current > 0 && (!mobileViewportRef.current || mobileDecoderUnlocked)) {
        const mobile = mobileViewportRef.current;
        const snapThreshold = 0.008;
        if (mobile && pendingSeekAtRef.current > 0 && performance.now() - pendingSeekAtRef.current > 1700) {
          const targetNotPresented = lastPresentedTimeRef.current < 0 || Math.abs(lastPresentedTimeRef.current - pendingSeekTimeRef.current) > 0.3;
          if (targetNotPresented) setShowPlaybackFallback(true);
          pendingSeekAtRef.current = 0;
          pendingSeekTimeRef.current = -1;
          mobileSeekPendingRef.current = false;
        }
        if (mobile && !fallbackPlayingRef.current && video.seeking) {
          const now = performance.now();
          if (slowSeekAtRef.current === 0) slowSeekAtRef.current = now;
          if (now - slowSeekAtRef.current > 1200) {
            setShowPlaybackFallback(true);
          }
        } else if (mobile && slowSeekAtRef.current > 0) {
          if (performance.now() - slowSeekAtRef.current > 450) {
            slowSeekCountRef.current += 1;
            if (slowSeekCountRef.current >= 3) setShowPlaybackFallback(true);
          } else {
            slowSeekCountRef.current = 0;
          }
          slowSeekAtRef.current = 0;
        }

        if (!fallbackPlayingRef.current) {
          // Keep mobile seeks directly tied to the finger. iOS Safari can lag
          // behind when each requested frame is still being decoded.
          const smoothing = mobile ? 1 : 0.12;
          smoothProgressRef.current += (targetProgressRef.current - smoothProgressRef.current) * smoothing;
          if (mobile && Math.abs(targetProgressRef.current - smoothProgressRef.current) < snapThreshold) {
            smoothProgressRef.current = targetProgressRef.current;
          }
        }

        const nextTime = Math.min(durationRef.current, Math.max(0, smoothProgressRef.current * durationRef.current));

        // Seeking guards
        const minimumSeekInterval = mobile ? 70 : 0;
        if (!fallbackPlayingRef.current && !video.seeking && !mobileSeekPendingRef.current && performance.now() - lastSeekAtRef.current >= minimumSeekInterval &&
            Math.abs(video.currentTime - nextTime) >= 0.035 &&
            Math.abs(nextTime - lastSeekRef.current) >= 0.035) {
          try {
            lastSeekRef.current = nextTime;
            lastSeekAtRef.current = performance.now();
            if (mobile) {
              pendingSeekTimeRef.current = nextTime;
              pendingSeekAtRef.current = performance.now();
              mobileSeekPendingRef.current = true;
            }
            const seekableVideo = video as HTMLVideoElement & { fastSeek?: (time: number) => void };
            if (!mobile && typeof seekableVideo.fastSeek === 'function') {
              seekableVideo.fastSeek(nextTime);
            } else {
              video.currentTime = nextTime;
            }
            onUpdateRef.current(nextTime, durationRef.current, smoothProgressRef.current);
            if (mobile) {
              const progressBucket = Math.round(smoothProgressRef.current * 100);
              if (progressBucket !== lastProgressEventRef.current) {
                lastProgressEventRef.current = progressBucket;
                window.dispatchEvent(new CustomEvent('dtm:strategy-progress', { detail: smoothProgressRef.current }));
              }
            }
          } catch (e) {
            console.error("Failed to seek video:", e);
            if (mobile) {
              slowSeekCountRef.current += 1;
              mobileSeekPendingRef.current = false;
              pendingSeekAtRef.current = 0;
              pendingSeekTimeRef.current = -1;
              if (slowSeekCountRef.current >= 3) setShowPlaybackFallback(true);
            }
          }
        }
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (videoFrameCallbackId !== null && loadedVideo?.cancelVideoFrameCallback) {
        loadedVideo.cancelVideoFrameCallback(videoFrameCallbackId);
      }
      window.removeEventListener('scroll', updateTargetProgress);
      window.removeEventListener('scroll', unlockMobileDecoder);
      window.removeEventListener('touchstart', unlockMobileDecoder);
      window.removeEventListener('resize', updateTargetProgress);
      mobileQuery.removeEventListener('change', updateViewportMode);
    };
  }, [scrollContainerRef]);

  const startFallbackPlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    fallbackPlayingRef.current = true;
    setFallbackPlaying(true);
    try {
      await video.play();
    } catch {
      fallbackPlayingRef.current = false;
      setFallbackPlaying(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="mobile-video-frame relative w-full h-[100vh] scale-y-[1.05] overflow-hidden bg-black shadow-[0_30px_90px_-40px_rgba(0,0,0,0.8)] md:aspect-video md:h-auto md:w-[min(98%,1600px)] md:rounded-[28px] md:shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]"
      style={{ transform: 'translateZ(0) scaleY(1.05)' }}
    >
      <video
        ref={videoRef}
        className="h-full w-full bg-black object-cover md:object-contain"
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleMetadata}
        onCanPlay={handleMetadata}
        onLoadedData={(event) => {
          handleMetadata(event);
          if (mobileViewportRef.current) setShowMobilePoster(false);
        }}
        onSeeked={() => {
          if (mobileViewportRef.current) setShowMobilePoster(false);
          slowSeekAtRef.current = 0;
          if (typeof videoRef.current?.requestVideoFrameCallback !== 'function') {
            mobileSeekPendingRef.current = false;
            pendingSeekAtRef.current = 0;
            pendingSeekTimeRef.current = -1;
          }
        }}
        onError={() => {
          readyRef.current = false;
          if (mobileViewportRef.current) setShowPlaybackFallback(true);
        }}
        onEnded={() => {
          if (mobileViewportRef.current) window.dispatchEvent(new CustomEvent('dtm:strategy-progress', { detail: 1 }));
        }}
        controls={fallbackPlaying}
        style={{ transform: 'translateZ(0)' }}
      >
      <source src="/videos/strategy-replay-scrub-ios-all-i.mp4" type="video/mp4" />
        <source src="/videos/strategy-replay.mp4" type="video/mp4" />
      </video>

      {showMobilePoster && (
        <div
          className="mobile-video-poster pointer-events-none absolute inset-0 z-[1] md:hidden"
          aria-hidden="true"
        />
      )}

      {/* Desktop Edge Fade - subtle dark edge fade into #000000 */}
      <div className="pointer-events-none absolute inset-0 md:block hidden"
           style={{
             background: 'linear-gradient(to bottom, transparent 72%, #000000 100%)'
           }}
      />

      {showPlaybackFallback && !fallbackPlaying && (
        <button
          type="button"
          onClick={startFallbackPlayback}
          className="absolute inset-x-4 bottom-5 z-10 mx-auto w-fit rounded-full border border-white/20 bg-black/85 px-5 py-3 text-sm font-medium text-white shadow-xl md:hidden"
        >
          Tap to watch the video
        </button>
      )}
    </div>
  );
}
