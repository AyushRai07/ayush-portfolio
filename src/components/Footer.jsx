import { links } from "../data";

const SOCIALS = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Upwork", href: links.upwork },
  { label: "Chess.com", href: links.chess },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 relative z-[1]">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
        <div className="font-mono text-xs text-textFaint">
          © 2026 Ayush Rai. Built with React &amp; Tailwind.
        </div>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-textDim hover:text-amber transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}