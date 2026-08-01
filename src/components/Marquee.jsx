import { marqueeItems } from "../data";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="border-t border-b border-line py-4 overflow-hidden bg-bgRaised">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[13px] text-textDim px-7 whitespace-nowrap border-r border-line"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
