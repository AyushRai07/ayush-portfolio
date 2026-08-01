import { process } from "../data";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <Reveal className="max-w-[600px] mb-[52px]">
          <div className="font-mono text-[12.5px] text-amber mb-3">// how-i-work</div>
          <h2 className="font-display font-bold text-[26px] sm:text-[32px]">git log --process</h2>
        </Reveal>

        <div className="border-l border-line ml-2">
          {process.map((step, i) => (
            <Reveal key={step.hash}>
              <div className="relative pl-8 pb-10 last:pb-0">
                <div className="absolute -left-[7px] top-1 w-2.5 h-2.5 rounded-full bg-bg border-2 border-amber" />
                <div className="font-mono text-sm text-textFaint">{step.hash}</div>
                <div className="font-display font-semibold text-base my-1.5">{step.title}</div>
                <p className="text-textDim text-sm leading-relaxed max-w-[520px] mb-3">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
