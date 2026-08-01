import useCountUp from "../hooks/useCountUp";

export default function StatCounter({ stat }) {
  const [ref, count] = useCountUp(stat.value);
  return (
    <div ref={ref} className="flex-1 text-center px-4">
      <div className="font-display font-bold text-[32px] sm:text-[40px] text-text">
        {stat.prefix}
        {count}
        {stat.suffix}
      </div>
      <div className="font-mono text-[12px] text-textFaint mt-1.5 uppercase tracking-wide">
        {stat.label}
      </div>
    </div>
  );
}
