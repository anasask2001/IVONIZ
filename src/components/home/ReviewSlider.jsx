"use client";

import { useEffect, useRef, useState } from "react";

/* Auto slider: small cards that move along one at a time, no buttons (user request, 31 Dec 2026).
   Built on native scroll-snap, so swipe, trackpad and arrow keys still work
   and every card stays in the static HTML. Moves every 4.5s; waits while
   hovered, focused, touched, off screen or in a background tab, and does not
   move by itself for visitors with "reduce motion" on. */
const DELAY = 4500;

export default function ReviewSlider({ children }) {
  const track = useRef(null);
  const hold = useRef(false);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0.2);

  const step = () => {
    const [a, b] = track.current.children;
    return b ? b.offsetLeft - a.offsetLeft : track.current.clientWidth;
  };

  /* Restarts whenever the card changes, so a swiped-to card gets its full time. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(track.current);
    const id = setInterval(() => {
      if (hold.current || !visible || document.hidden) return;
      const el = track.current;
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : (index + 1) * step(), behavior: "smooth" });
    }, DELAY);
    return () => { clearInterval(id); io.disconnect(); };
  }, [index]);

  const onScroll = () => {
    const el = track.current;
    setIndex(Math.round(el.scrollLeft / step()));
    setProgress((el.scrollLeft + el.clientWidth) / el.scrollWidth);
  };

  const wait = () => { hold.current = true; };
  const resume = () => { hold.current = false; };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Google reviews"
      className="flex flex-col flex-1 min-w-0"
      onMouseEnter={wait}
      onMouseLeave={resume}
      onFocus={wait}
      onBlur={resume}
      onTouchStart={wait}
      onTouchEnd={resume}
      onTouchCancel={resume}
    >
      <ul
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Reviews, scroll sideways for more"
        className="relative m-0 p-0 list-none flex flex-1 gap-4 overflow-x-auto snap-x snap-mandatory rounded-[22px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="mt-4 h-[3px] rounded-full bg-black/10 overflow-hidden" aria-hidden="true">
        <div className="h-full bg-black rounded-full origin-left transition-transform duration-500" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
