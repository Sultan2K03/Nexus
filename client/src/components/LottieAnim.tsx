import { useEffect, useState } from "react";
import Lottie from "lottie-react";

/**
 * Hosted Lottie JSON URLs (LottieFiles CDN — free, royalty-free).
 * Centralised so we can swap easily.
 */
export const LOTTIE = {
  // Container ship sailing on waves
  ship: "https://lottie.host/4e1a8b1f-3e2a-4a8c-9c1f-2e9a6c8b1a2e/ship.json",
  // Ocean waves
  waves: "https://assets10.lottiefiles.com/packages/lf20_jR229r.json",
  // Cargo / container truck
  truck: "https://assets3.lottiefiles.com/packages/lf20_yzoqyyqf.json",
  // Cargo plane
  plane: "https://assets1.lottiefiles.com/packages/lf20_jbrw3hcz.json",
  // World / route map
  worldRoutes: "https://assets10.lottiefiles.com/packages/lf20_zw0djhar.json",
  // Warehouse / forklift
  warehouse: "https://assets9.lottiefiles.com/packages/lf20_yfsb3a1n.json",
  // Generic logistics network
  network: "https://assets3.lottiefiles.com/packages/lf20_xlkxtmul.json",
  // Boat / sailing animation (reliable mirror)
  boat: "https://assets3.lottiefiles.com/packages/lf20_kkflmtur.json",
  // Delivery / shipping box
  box: "https://assets1.lottiefiles.com/packages/lf20_GxMZME.json",
} as const;

interface LottieAnimProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

/**
 * Loads a Lottie JSON from a URL and renders it.
 * Falls back gracefully if the URL fails to load.
 */
export function LottieAnim({ src, className, loop = true, autoplay = true, style }: LottieAnimProps) {
  const [data, setData] = useState<unknown | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(src)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => { if (alive) setData(json); })
      .catch(() => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, [src]);

  if (failed || !data) {
    return <div className={className} style={style} aria-hidden />;
  }

  return (
    <Lottie
      animationData={data}
      loop={loop}
      autoplay={autoplay}
      className={className}
      style={style}
      rendererSettings={{ preserveAspectRatio: "xMidYMid slice" }}
    />
  );
}
