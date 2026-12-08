"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LoaderMark } from "@/components/ui/Logo";
import "lenis/dist/lenis.css";

/** First load: the mark draws itself, then the screen lifts. CSS only, so it never waits for JavaScript. */
export function Splash() {
  return <div aria-hidden className="splash"><LoaderMark className="w-36 sm:w-44" /><span className="splash-bar" /></div>;
}

/**
 * Page change: pages are prefetched and swap at once, so the veil appears with the new page and lifts off it.
 * Navigation is never delayed.
 */
export function RouteVeil() {
  const path = usePathname();
  const [first] = useState(path);
  const [moved, setMoved] = useState(false);
  if (!moved && path !== first) setMoved(true);
  return moved ? <div key={path} aria-hidden className="veil"><LoaderMark className="w-24" /></div> : null;
}

/** Eased wheel and anchor scrolling. Touch keeps the phone's own scrolling; reduced motion keeps everything native. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true, lerp: 0.11 });
    return () => lenis.destroy();
  }, []);
  return null;
}
