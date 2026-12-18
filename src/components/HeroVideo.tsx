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
  const durationRef = useRef(0);
  const readyRef = useRef(false);
  const mobileViewportRef = useRef(false);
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

    const updateMobilePlaybackProgress = () => {
      if (!mobileQuery.matches || !loadedVideo || durationRef.current <= 0) return;
      const progress = Math.min(1, Math.max(0, loadedVideo.currentTime / durationRef.current));
      onUpdateRef.current(loadedVideo.currentTime, durationRef.current, progress);
      const progressBucket = Math.round(progress * 100);
      if (progressBucket !== lastProgressEventRef.current) {
        lastProgressEventRef.current = progressBucket;
        window.dispatchEvent(new CustomEvent('dtm:strategy-progress', { detail: progress }));
      }
    };

    const startMobilePlayback = () => {
      if (!mobileQuery.matches || !loadedVideo || loadedVideo.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !loadedVideo.paused) return;
      loadedVideo.muted = true;
      loadedVideo.loop = true;
      void loadedVideo.play().then(() => {
        setShowPlaybackFallback(false);
      }).catch(() => {
        setShowPlaybackFallback(true);
      });
    };

    loadedVideo?.addEventListener('loadeddata', startMobilePlayback);
    loadedVideo?.addEventListener('canplay', startMobilePlayback);
    loadedVideo?.addEventListener('timeupdate', updateMobilePlaybackProgress);
    startMobilePlayback();

    const updateTargetProgress = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollDistance = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollDistance));
      targetProgressRef.current = progress;
    };

    window.addEventListener('scroll', updateTargetProgress, { passive: true });
    window.addEventListener('resize', updateTargetProgress);
    updateTargetProgress();

    const tick = () => {
      updateTargetProgress();

      const video = videoRef.current;
      if (video && readyRef.current && durationRef.current > 0 && !mobileViewportRef.current) {
        smoothProgressRef.current += (targetProgressRef.current - smoothProgressRef.current) * 0.12;

        const nextTime = Math.min(durationRef.current, Math.max(0, smoothProgressRef.current * durationRef.current));
        if (!video.seeking && Math.abs(video.currentTime - nextTime) >= 0.035 && Math.abs(nextTime - lastSeekRef.current) >= 0.035) {
          try {
            lastSeekRef.current = nextTime;
            const seekableVideo = video as HTMLVideoElement & { fastSeek?: (time: number) => void };
            if (typeof seekableVideo.fastSeek === 'function') {
              seekableVideo.fastSeek(nextTime);
            } else {
              video.currentTime = nextTime;
            }
            onUpdateRef.current(nextTime, durationRef.current, smoothProgressRef.current);
          } catch (error) {
            console.error("Failed to seek video:", error);
          }
        }
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      loadedVideo?.removeEventListener('loadeddata', startMobilePlayback);
      loadedVideo?.removeEventListener('canplay', startMobilePlayback);
      loadedVideo?.removeEventListener('timeupdate', updateMobilePlaybackProgress);
      window.removeEventListener('scroll', updateTargetProgress);
      window.removeEventListener('resize', updateTargetProgress);
      mobileQuery.removeEventListener('change', updateViewportMode);
    };
  }, [scrollContainerRef]);

  const startFallbackPlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    setFallbackPlaying(true);
    try {
      await video.play();
    } catch {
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
      <source src="/videos/strategy-replay-scrub-ios.mp4" type="video/mp4" />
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
