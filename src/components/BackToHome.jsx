import { useEffect, useState } from "react";
import { scrollToId } from "./Navbar";

export default function BackToHome() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return;
    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(home);
    return () => io.disconnect();
  }, []);

  return (
    <button
      onClick={() => scrollToId("home")}
      aria-label="Back to home"
      className={`fixed right-6 bottom-6 z-[90] w-12 h-12 rounded-full bg-bgRaised border border-line flex items-center justify-center text-amber transition-all duration-300 hover:border-amber hover:-translate-y-1 ${
        show ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-3"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
