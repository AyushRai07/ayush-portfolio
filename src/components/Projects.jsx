import { projects } from "../data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="work" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <Reveal className="max-w-[600px] mb-[52px]">
          <div className="font-mono text-[12.5px] text-amber mb-3">
            // featured-work
          </div>
          <h2 className="font-display font-bold text-[26px] sm:text-[32px]">
            Featured Projects
          </h2>
          <p className="text-textDim mt-3 text-[15.5px] leading-relaxed">
            A few things I've built recently.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <Reveal key={p.title}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full overflow-hidden rounded-xl border border-line bg-bgRaised transition-all duration-300 hover:-translate-y-1 hover:border-violet hover:shadow-[0_14px_35px_-15px_rgba(0,0,0,0.55)]"
              >
                {p.image ? (
                  <div className="overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="w-full aspect-[16/10] bg-bgEditor border-b border-dashed border-line flex items-center justify-center text-textFaint font-mono text-xs">
                    Project Image
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-[36px] h-[36px] rounded-lg bg-bg border border-line flex items-center justify-center text-amber font-mono text-sm">
                      {p.icon}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-textFaint">
                        ★ {p.tag}
                      </span>

                      <span className="text-textFaint transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </div>
                  </div>

                  <h3 className="text-[20px] font-display font-semibold mb-3">
                    {p.title}
                  </h3>

                  <p className="text-textDim text-[15px] leading-7 mb-5">
                    {p.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11.5px] text-textFaint border border-line rounded px-2 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}