import { useEffect, useRef, useState } from "react";
import { services } from "../data";
import Reveal from "./Reveal";

const CLONES = 3;
const extended = [
  ...services.slice(-CLONES),
  ...services,
  ...services.slice(0, CLONES),
];

export default function Services() {
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const isHovering = useRef(false);
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });
  const settleTimeout = useRef(null);
  const posRef = useRef(CLONES);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToPos = (pos, smooth = true) => {
    const track = trackRef.current;
    const item = itemRefs.current[pos];
    if (!track || !item) return;
    track.scrollTo({
      left: item.offsetLeft - track.offsetLeft,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const setPos = (pos) => {
    posRef.current = pos;
    setActiveIndex(((pos - CLONES) % services.length + services.length) % services.length);
  };

  // start on the first real card (past the leading clones), no animation
  useEffect(() => {
    scrollToPos(CLONES, false);
  }, []);

  const goToDelta = (delta) => {
    const next = posRef.current + delta;
    setPos(next);
    scrollToPos(next, true);
  };

  const goToRealIndex = (realIndex) => {
    const candidates = [-1, 0, 1].map((k) => CLONES + realIndex + k * services.length);
    const nearest = candidates.reduce((best, c) =>
      Math.abs(c - posRef.current) < Math.abs(best - posRef.current) ? c : best
    );
    setPos(nearest);
    scrollToPos(nearest, true);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (isHovering.current || isDragging.current) return;
      goToDelta(1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const closestPos = () => {
    const track = trackRef.current;
    let closest = posRef.current;
    let minDist = Infinity;
    itemRefs.current.forEach((item, i) => {
      if (!item) return;
      const dist = Math.abs(item.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    });
    return closest;
  };

  // after scrolling settles, silently wrap clones back to the matching real card
  const settleAndWrap = () => {
    const pos = closestPos();
    setPos(pos);
    if (pos < CLONES) {
      const wrapped = pos + services.length;
      posRef.current = wrapped;
      scrollToPos(wrapped, false);
    } else if (pos >= CLONES + services.length) {
      const wrapped = pos - services.length;
      posRef.current = wrapped;
      scrollToPos(wrapped, false);
    }
  };

  const handleScroll = () => {
    if (isDragging.current) return;
    clearTimeout(settleTimeout.current);
    settleTimeout.current = setTimeout(settleAndWrap, 120);
  };

  const endDrag = () => {
    if (!isDragging.current || !trackRef.current) return;
    isDragging.current = false;
    trackRef.current.style.scrollSnapType = "x mandatory";
    settleAndWrap();
  };

  const onPointerDown = (e) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, scrollLeft: trackRef.current.scrollLeft };
    trackRef.current.style.scrollSnapType = "none";
    trackRef.current.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStart.current.x;
    trackRef.current.scrollLeft = dragStart.current.scrollLeft - dx;
  };

  return (
    <section id="services" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <Reveal className="max-w-[600px] mb-[52px]">
          <div className="font-mono text-[12.5px] text-amber mb-3">// services</div>
          <h2 className="font-display font-bold text-[26px] sm:text-[32px]">
            What I can build for you
          </h2>
          <p className="text-textDim mt-3 text-[15.5px] leading-relaxed">
            Pick a scope, or describe the problem - I'll figure out the stack.
          </p>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseEnter={() => (isHovering.current = true)}
          onMouseLeave={() => (isHovering.current = false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-2 pb-2 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {extended.map((s, i) => (
            <div
              key={`${s.title}-${i}`}
              ref={(el) => (itemRefs.current[i] = el)}
              className="snap-start shrink-0 basis-full sm:basis-[calc(50%-10px)] md:basis-[calc(33.333%-14px)]"
            >
              <div className="bg-bgRaised border border-line rounded-[10px] p-6 h-full hover:border-amber hover:-translate-y-1 transition-all">
                <div className="font-mono text-sm text-violet mb-3.5">
                  function <span className="text-amber">{s.fn}</span>
                </div>
                <h3 className="text-xl font-display font-semibold mb-2.5">{s.title}</h3>
                <p className="text-textDim text-base leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => goToRealIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i ? "w-6 bg-amber" : "w-1.5 bg-line hover:bg-textFaint"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}