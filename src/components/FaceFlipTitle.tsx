"use client";

interface FaceFlipTitleProps {
  currentTime: number;
  steps: { title: string; startTime: number; endTime: number }[];
}

export default function FaceFlipTitle({ currentTime, steps }: FaceFlipTitleProps) {
  if (!steps.length) return null;

  const activeIndex = Math.max(0, steps.findIndex((step) => currentTime >= step.startTime && currentTime < step.endTime));
  const faceAngle = 360 / steps.length;

  return (
    <div className="relative h-36 w-full [perspective:1100px] md:h-44" aria-live="polite">
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: 'rotateX(' + (activeIndex * faceAngle) + 'deg)', transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
        {steps.map((step, i) => {
          return (
            <div
              key={i}
              className="absolute inset-x-0 top-1/2 flex h-28 -translate-y-1/2 items-center justify-center px-5 text-center transition-opacity duration-150 [backface-visibility:hidden] md:h-36"
              style={{
                transform: 'rotateX(' + (-i * faceAngle) + 'deg) translateZ(112px)',
                opacity: i === activeIndex ? 1 : 0,
              }}
            >
              <h2 className="max-w-[310px] text-lg font-bold leading-tight text-white md:text-2xl">
                {step.title}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
}
