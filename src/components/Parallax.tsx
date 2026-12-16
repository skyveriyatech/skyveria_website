"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  maxShift?: number;
  className?: string;
}

/**
 * Silky-smooth damped lerp vertical parallax layer driven by scroll position.
 */
export function ParallaxLayer({
  children,
  speed = 0.15,
  maxShift = 72,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;
    let currentY = 0;
    let targetY = 0;
    let running = false;

    const computeTarget = () => {
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const raw = (elementCenter - viewportCenter) * speed;
      targetY = Math.max(-maxShift, Math.min(maxShift, raw));
    };

    const tick = () => {
      currentY += (targetY - currentY) * 0.14;
      if (Math.abs(targetY - currentY) < 0.05) {
        currentY = targetY;
        el.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
        running = false;
        return;
      }
      el.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      computeTarget();
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentY = targetY;
    el.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;

    window.addEventListener("scroll", startLoop, { passive: true });
    window.addEventListener("resize", startLoop, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", startLoop);
      window.removeEventListener("resize", startLoop);
    };
  }, [speed, maxShift]);

  return (
    <div ref={ref} className={`parallax-layer ${className}`}>
      {children}
    </div>
  );
}

interface ParallaxImageFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-scrubbed internal image depth: photo smoothly scales and counter-scrolls
 * inside an overflow-hidden frame for a gallery parallax window effect.
 */
export function ParallaxImageFrame({
  children,
  className = "",
}: ParallaxImageFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;

    const update = () => {
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      const shiftY = clamped * -22;
      const scale = 1.12 - Math.abs(clamped) * 0.04;
      inner.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="parallax-layer h-full w-full"
        style={{ transform: "scale(1.1)" }}
      >
        {children}
      </div>
    </div>
  );
}

interface LazyParallaxImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}

/**
 * Scroll-triggered lazy-loaded image with architectural shimmer skeleton
 * and smooth curtain + scale unveil once in view and decoded.
 */
export function LazyParallaxImage({
  src,
  alt,
  sizes,
  className = "",
}: LazyParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "120px 900px 120px 900px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#EEF2F6] ${
        !loaded ? "lazy-shimmer" : ""
      }`}
    >
      {inView && (
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-all duration-700 ease-out ${
            loaded
              ? "scale-100 opacity-100"
              : "scale-105 opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
}

interface ScrollScrubExpandProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Continuous scroll-driven reveal: smoothly expands scale and softens corner radius
 * as the section enters the viewport.
 */
export function ScrollScrubExpand({
  children,
  className = "",
}: ScrollScrubExpandProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh - rect.top) / (vh * 0.65);
      const t = Math.max(0, Math.min(1, raw));
      const eased = 1 - Math.pow(1 - t, 3);
      const scale = 0.93 + eased * 0.07;
      const radius = 28 - eased * 12;
      el.style.transform = `scale(${scale.toFixed(4)})`;
      el.style.borderRadius = `${radius.toFixed(1)}px`;
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`parallax-layer ${className}`}>
      {children}
    </div>
  );
}

interface PerspectiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Interactive 3D perspective cursor tilt & subtle specular highlight on hover.
 */
export function PerspectiveTiltCard({
  children,
  className = "",
}: PerspectiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 6;
    const rotateX = (0.5 - y) * 6;

    card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(108, 122, 137, 0.12), transparent 55%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}

interface MouseParallaxAnchorProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Cursor-reactive floating depth layer for hero showcase compositions.
 */
export function MouseParallaxAnchor({
  children,
  strength = 18,
  className = "",
}: MouseParallaxAnchorProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let curX = 0;
    let curY = 0;
    let tarX = 0;
    let tarY = 0;
    let active = false;

    const tick = () => {
      curX += (tarX - curX) * 0.08;
      curY += (tarY - curY) * 0.08;
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      if (Math.abs(tarX - curX) > 0.05 || Math.abs(tarY - curY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tarX = nx * strength;
      tarY = ny * strength;
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`parallax-layer ${className}`}>
      {children}
    </div>
  );
}

interface ParallaxRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Scroll-triggered smooth reveal when content enters the viewport.
 */
export function ParallaxReveal({
  children,
  delayMs = 0,
  className = "",
}: ParallaxRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 900px -48px 900px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-block ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Subtle hairline reading/scroll indicator mounted along the header bottom edge.
 */
export function ScrollProgressLine() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none h-[2px] w-full bg-transparent">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#6C7A89] transition-transform duration-75"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
