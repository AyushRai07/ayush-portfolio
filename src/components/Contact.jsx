import { links } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-[100px] relative z-[1]">
      <div className="max-w-[1120px] mx-auto px-6">
        <Reveal>
          <div className="bg-bgEditor border border-line rounded-[10px] p-6 sm:p-10 md:p-12 text-center">
            <h2 className="font-display font-bold text-[24px] sm:text-[32px] mb-3.5">
              Have a project in mind?
            </h2>
            <p className="text-textDim mb-[30px] text-[15.5px]">
              Open to freelance work, contract roles, and long-term collaborations.
            </p>
            <div className="font-mono text-sm text-green bg-bg border border-line rounded-md px-4 py-3 max-w-[420px] mx-auto mb-6 text-left">
              <span className="text-amber mr-2">$</span>send --message --to={links.email}
            </div>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                href={`mailto:${links.email}`}
                className="font-mono text-[13px] px-[18px] py-[9px] rounded-md bg-amber text-bg font-bold hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(242,169,59,0.5)] transition-all"
              >
                Email Me →
              </a>
              <a
                  href={links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] px-[18px] py-[9px] rounded-md border border-line hover:border-amber hover:text-amber transition-colors"
              >
                View Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}