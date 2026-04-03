"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

// Updated: Restored original video-scrubbing behavior for high-quality hero.mp4
export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mapped mathematically to the scroll progress (adjust max time if needed)
  const videoTime = useTransform(scrollYProgress, [0, 1], [0, 5.0]);

  useMotionValueEvent(videoTime, "change", (latest) => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      videoRef.current.currentTime = latest;
    }
  });

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
        
        {!videoLoaded && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black text-[#FFEA00] text-lg font-mono">
            Loading Hero Content...
          </div>
        )}

        <video
          ref={videoRef}
          src="/hero.mp4"
          muted
          playsInline
          preload="auto"
          onCanPlayThrough={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
