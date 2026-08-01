import { technologies } from "../data";
import Reveal from "./Reveal";

export default function Tech() {
  return (
    <section id="tech" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <Reveal className="max-w-[600px] mb-[52px]">
          <div className="font-mono text-[12.5px] text-amber mb-3">// tech-stack</div>
          <h2 className="font-display font-bold text-[26px] sm:text-[32px]">
            Technologies I Work With
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technologies.map((block) => (
            <Reveal key={block.category}>
              <div className="bg-bgEditor border border-line rounded-xl p-5 sm:p-7 h-full">
                <div className="font-mono text-sm text-textFaint mb-5">
                  <span className="text-violet">import</span> {"{"} {block.category} {"}"}
                </div>
                <div className="flex flex-wrap gap-4">
                  {block.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-center gap-3 bg-bg border border-line rounded-lg px-4 py-3 transition-all duration-200 hover:border-amber/50 hover:-translate-y-0.5"
                    >
                      <img
                        src={item.logo}
                        alt={item.name}
                        className="w-7 h-7 object-contain"
                      />
                      <span className="font-mono text-sm sm:text-base text-textDim group-hover:text-text transition-colors duration-200">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}