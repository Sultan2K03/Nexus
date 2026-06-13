import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  poster?: string;
  className?: string;
  overlayClassName?: string;
  opacity?: number;
}

/**
 * Cinematic looping background video. Falls back to poster if video can't play
 * (Safari low-power mode, prefers-reduced-motion, fetch failure).
 */
export function BackgroundVideo({ src, poster, className = "", overlayClassName = "from-background/60 via-background/70", opacity = 0.5 }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    v.play().catch(() => {});
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {poster && !ready && (
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ opacity }} />
      )}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setReady(true)}
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${overlayClassName}`} />
    </div>
  );
}

/** Curated royalty-free Pexels MP4 URLs for logistics scenes. */
export const VIDEO = {
  port: "https://videos.pexels.com/video-files/3015510/3015510-uhd_2560_1440_24fps.mp4",
  containerShip: "https://videos.pexels.com/video-files/2169880/2169880-uhd_2560_1440_30fps.mp4",
  cityPort: "https://videos.pexels.com/video-files/2887463/2887463-uhd_2560_1440_24fps.mp4",
  highway: "https://videos.pexels.com/video-files/2103099/2103099-uhd_2560_1440_30fps.mp4",
  warehouse: "https://videos.pexels.com/video-files/4488740/4488740-uhd_2560_1440_25fps.mp4",
  globe: "https://videos.pexels.com/video-files/3129957/3129957-uhd_3840_2160_25fps.mp4",
} as const;
