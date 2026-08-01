import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", target: "home" },
  { label: "About Me", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Services", target: "services" },
  { label: "Projects", target: "work" },
];

export function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-bg/75 backdrop-blur-md border-b border-line">
      <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => go("home")} className="font-mono text-sm font-medium">
          ~/<span className="text-amber">ayush-rai</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => go(item.target)}
              className="text-sm text-textDim hover:text-text transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="font-mono text-[13px] px-[18px] py-[9px] rounded-md bg-amber text-bg font-semibold hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(242,169,59,0.5)] transition-all"
          >
            Contact Me
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden w-9 h-9 flex items-center justify-center text-text"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="w-6 h-6"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden border-t border-line bg-bg/95 backdrop-blur-md transition-all duration-300 ${
          open ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              onClick={() => go(item.target)}
              className="text-left text-[15px] text-textDim hover:text-amber py-2.5 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="mt-2 font-mono text-[13px] px-[18px] py-[10px] rounded-md bg-amber text-bg font-semibold text-center"
          >
            Contact Me
          </button>
        </div>
      </div>
    </nav>
  );
}