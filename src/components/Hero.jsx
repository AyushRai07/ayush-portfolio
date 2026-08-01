import { useEffect, useState } from "react";
import { profile, stack, stackAlt } from "../data";
import { scrollToId } from "./Navbar";

function useTypedStatus(statuses) {
  const [text, setText] = useState("");

  useEffect(() => {
    let s = 0, i = 0, deleting = false, timeout;

    const tick = () => {
      const current = statuses[s];
      setText(deleting ? current.slice(0, i) : current.slice(0, i));
      if (!deleting) i++;
      else i--;

      if (!deleting && i === current.length + 1) {
        deleting = true;
        timeout = setTimeout(tick, 1400);
        return;
      }
      if (deleting && i < 0) {
        deleting = false;
        s = (s + 1) % statuses.length;
        i = 0;
      }
      timeout = setTimeout(tick, deleting ? 35 : 60);
    };

    timeout = setTimeout(tick, 60);
    return () => clearTimeout(timeout);
  }, [statuses]);

  return text;
}

export default function Hero() {
  const typed = useTypedStatus(profile.statuses);

  return (
    <section id="home" className="pt-[110px] sm:pt-[130px] md:pt-[150px] pb-[70px] sm:pb-[90px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center">
        <div>
          <div className="font-mono text-[13px] text-green flex items-center gap-2 mb-[22px]">
            <span className="w-[7px] h-[7px] rounded-full bg-green shadow-[0_0_0_3px_rgba(107,203,141,0.15)]" />
            AVAILABLE FOR FREELANCE WORK
          </div>
          <h1 className="font-display font-bold leading-[1.08] text-[34px] sm:text-[44px] lg:text-[54px] mb-5">
            {profile.tagline}
          </h1>
          <p className="text-[17px] text-textDim max-w-[480px] leading-relaxed mb-8">
            Full-stack developer specializing in <span className="text-amber">React</span>,{" "}
            <span className="text-violet">Node.js</span> and the MERN stack - turning briefs into
            shipped products, from first commit to production deploy.
          </p>
          <div className="flex gap-3.5 flex-wrap mb-10">
            <button
              onClick={() => scrollToId("work")}
              className="font-mono text-[13px] px-[18px] py-[9px] rounded-md bg-amber text-bg font-bold tracking-wide hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(242,169,59,0.5)] transition-all"
            >
              View Work →
            </button>
            <button
              onClick={() => scrollToId("contact")}
              className="font-mono text-[13px] px-[18px] py-[9px] rounded-md border border-line text-text hover:border-amber hover:text-amber transition-colors"
            >
              Get in Touch
            </button>
          </div>
          <div className="flex gap-5 flex-wrap font-mono text-[12.5px] text-textFaint">
            <div><span className="text-textDim">Core:</span> {stack.join(" · ")}</div>
            <div><span className="text-textDim">Also:</span> {stackAlt.join(" · ")}</div>
          </div>
        </div>

        <div className="bg-bgEditor border border-line rounded-[10px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-bgRaised">
            <div className="w-2.5 h-2.5 rounded-full bg-red" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber" />
            <div className="w-2.5 h-2.5 rounded-full bg-green" />
          </div>
          <div className="flex border-b border-line">
            <div className="px-4 py-[9px] font-mono text-[12.5px] text-amber bg-bgEditor border-t-2 border-t-amber -mt-px border-r border-line">
              profile.ts
            </div>
            <div className="px-4 py-[9px] font-mono text-[12.5px] text-textFaint border-r border-line">
              availability.json
            </div>
          </div>
          <div className="px-4 sm:px-5 py-4 sm:py-[22px] font-mono text-[12px] sm:text-[13.5px] leading-[1.8] sm:leading-[1.9] overflow-x-auto">
            <div><span className="inline-block w-[22px] text-textFaint select-none">1</span><span className="text-violet">const</span> <span className="text-textDim">developer</span> = {"{"}</div>
            <div><span className="inline-block w-[22px] text-textFaint select-none">2</span>&nbsp;&nbsp;name: <span className="text-green">"Ayush Rai"</span>,</div>
            <div><span className="inline-block w-[22px] text-textFaint select-none">3</span>&nbsp;&nbsp;role: <span className="text-green">"Associate Software Developer"</span>,</div>
            <div><span className="inline-block w-[22px] text-textFaint select-none">4</span>&nbsp;&nbsp;stack: [<span className="text-green">"React"</span>, <span className="text-green">"Node"</span>, <span className="text-green">"MongoDB"</span>],</div>
            <div><span className="inline-block w-[22px] text-textFaint select-none">5</span>&nbsp;&nbsp;experience: <span className="text-green">"2 yrs shipping production apps"</span>,</div>
            <div>
              <span className="inline-block w-[22px] text-textFaint select-none">6</span>&nbsp;&nbsp;status:{" "}
              <span className="text-green">{typed}</span>
              <span className="text-amber animate-blink">▍</span>
            </div>
            <div><span className="inline-block w-[22px] text-textFaint select-none">7</span>{"}"}; </div>
          </div>
        </div>
      </div>
    </section>
  );
}