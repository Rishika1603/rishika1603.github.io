import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type HeroVideoProps = {
  src: string;
  fallback?: string;
};

export default function HeroVideo({ src, fallback }: HeroVideoProps) {
  const reduced = useReducedMotion();
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (reduced) return;

    const video = document.querySelector<HTMLVideoElement>("video.hero-video");
    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";

    const onMetadata = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {
          const onFirstInteraction = () => {
            video.play().catch(() => {
            });
            window.removeEventListener("click", onFirstInteraction);
            window.removeEventListener("touchstart", onFirstInteraction);
          };
          window.addEventListener("click", onFirstInteraction);
          window.addEventListener("touchstart", onFirstInteraction);
        });
      }
    };

    if (video.readyState >= video.HAVE_METADATA) {
      onMetadata();
    } else {
      video.addEventListener("loadedmetadata", onMetadata);
    }

    const tl = gsap.timeline({ paused: true });
    tl.to(video, { opacity: 0, duration: 0.5 })
      .to(video, { opacity: 1, duration: 0.5 });

    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: video,
      start: "top top",
      end: "bottom bottom",
      onEnter: () => tl.play(),
      onLeave: () => tl.reverse(),
      onEnterBack: () => tl.play(),
      onLeaveBack: () => tl.reverse(),
    });

    return () => {
      scrollTriggerRef.current?.kill();
      tl.kill();
      video.removeEventListener("loadedmetadata", onMetadata);
    };
  }, [reduced, src]);

  if (reduced) {
    return fallback ? (
      <img
        src={fallback}
        alt="Hero background image (reduced‑motion fallback)"
        className="absolute inset-0 w-full h-full object-cover"
      />
    ) : null;
  }

  return (
    <video
      className="hero-video absolute inset-0 w-full h-full object-cover"
      src={src}
    />
  );
}
