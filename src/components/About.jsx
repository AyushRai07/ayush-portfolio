import { profile, stats, about } from "../data";
import Reveal from "./Reveal";
import StatCounter from "./StatCounter";

export default function About() {
  return (
    <section id="about" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-14 items-center mb-16">
          <Reveal>
            <div className="font-mono text-[12.5px] text-amber mb-3">// about</div>
            <h2 className="font-display font-bold text-[26px] sm:text-[32px] mb-6">
              A developer who ships, not just codes.
            </h2>
            {profile.bio.map((p, i) => (
              <p key={i} className="text-textDim text-[15.5px] leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <div className="bg-bgEditor border border-line rounded-[10px] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-bgRaised font-mono text-xs text-textFaint">
                <span className="w-2 h-2 rounded-full bg-red" />
                <span className="w-2 h-2 rounded-full bg-amber" />
                <span className="w-2 h-2 rounded-full bg-green" />
                <span className="ml-2">ayush.jpg</span>
              </div>
              <div className="p-5">
                {about.photo ? (
                  <img
                    src={about.photo}
                    alt="Ayush Rai"
                    className="w-full h-[320px] sm:h-[420px] md:h-[560px] object-cover rounded-md"
                  />
                ) : (
                  <div className="w-full h-[320px] sm:h-[420px] md:h-[560px] rounded-md flex items-center justify-center text-textFaint font-mono text-xs bg-bg border border-dashed border-line">
                    your photo goes here
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="bg-bgRaised border border-line rounded-[10px] py-8 px-4 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-line">
            {stats.map((s) => (
              <StatCounter key={s.label} stat={s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}