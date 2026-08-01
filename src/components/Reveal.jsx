import useReveal from "../hooks/useReveal";

export default function Reveal({ children, className = "" }) {
  const [ref, inView] = useReveal();
  return (
    <div ref={ref} className={`reveal ${inView ? "in-view" : ""} ${className}`}>
      {children}
    </div>
  );
}
