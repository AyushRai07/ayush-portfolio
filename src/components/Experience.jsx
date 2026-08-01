import { useState } from "react";
import { GraduationCap, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import { experience, education } from "../data";

const tabs = [
  { id: "experience", label: "experience.js" },
  { id: "education", label: "education.js" },
];

const TabButton = ({ active, label, onClick }) => (
  <button
    onClick={onClick}
    className={`relative -mb-px border-b-2 px-5 py-3 font-mono text-sm transition-all duration-300 ${
      active
        ? "border-amber bg-bgRaised text-amber"
        : "border-transparent text-textDim hover:bg-bgRaised hover:text-text"
    }`}
  >
    {label}
  </button>
);

const SectionHeader = () => (
  <Reveal>
    <div className="mb-12">
      <p className="mb-3 font-mono text-sm text-violet">
        // experience
      </p>

      <h2 className="text-3xl font-bold text-text md:text-4xl">
        Experience & Education
      </h2>

      <p className="mt-4 max-w-2xl leading-7 text-textDim">
        Where I've worked, and where I learned the fundamentals.
      </p>
    </div>
  </Reveal>
);

const ExperienceSidebar = ({ item }) => (
  <div className="w-full md:w-72 md:flex-shrink-0">
    <div className="flex flex-row items-center gap-4 md:flex-col md:items-start md:gap-3">
      <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-line bg-white p-3">
          <img
              src={item.logo}
              alt={item.company}
              className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
      </div>

      <div>
        <a
          href={item.companyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-base font-semibold text-text transition-all duration-300 hover:translate-x-1 hover:text-amber"
        >
          {item.company}
        </a>

        <p className="mt-3 font-mono text-xs uppercase tracking-wide text-textFaint">
          {item.range}
        </p>
      </div>
    </div>
  </div>
);

const EducationSidebar = ({ item }) => (
  <div className="w-full md:w-72 md:flex-shrink-0">
    <div className="flex flex-row items-center gap-4 md:flex-col md:items-start">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-bgRaised">
        <GraduationCap className="h-7 w-7 text-violet" />
      </div>

      <div>
        <a
          href={item.schoolLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-base font-semibold text-text transition-all duration-300 hover:translate-x-1 hover:text-amber"
        >
          {item.school}
        </a>

        <p className="mt-3 font-mono text-xs uppercase tracking-wide text-textFaint">
          {item.range}
        </p>
      </div>
    </div>
  </div>
);

const ExperienceCard = ({ item }) => (
  <Reveal>
        <article className="group relative overflow-hidden rounded-2xl border border-line bg-bgEditor transition-all duration-300 hover:-translate-y-1 hover:border-textDim">
      <div className="absolute left-0 top-0 h-full w-1 bg-violet opacity-60 transition-all duration-300 group-hover:bg-amber group-hover:opacity-100" />

      <div className="flex flex-col gap-6 p-6 md:flex-row md:p-8">
        <ExperienceSidebar item={item} />

        <div className="flex-1">
          <div className="inline-flex items-center rounded-full border border-line bg-bgRaised px-3 py-1 font-mono text-xs uppercase tracking-wider text-violet">
            Role
          </div>

          <h3 className="mt-3 text-2xl font-semibold text-text">
            {item.title}
          </h3>

          <p className="mt-5 leading-8 text-textDim">
            {item.desc}
          </p>
        </div>
      </div>
    </article>
  </Reveal>
);

const EducationCard = ({ item }) => (
  <Reveal>
    <article className="group relative overflow-hidden rounded-2xl border border-line bg-bgEditor transition-all duration-300 hover:-translate-y-1 hover:border-textDim">
      <div className="absolute left-0 top-0 h-full w-1 bg-violet opacity-60 transition-all duration-300 group-hover:bg-amber group-hover:opacity-100" />

      <div className="flex flex-col gap-6 p-6 md:flex-row md:p-8">
        <EducationSidebar item={item} />

        <div className="flex-1">
          <div className="inline-flex items-center rounded-full border border-line bg-bgRaised px-3 py-1 font-mono text-xs uppercase tracking-wider text-violet">
            Degree
          </div>

          <h3 className="mt-4 text-2xl font-semibold text-text">
            {item.title}
          </h3>

          <p className="mt-5 leading-8 text-textDim">
            {item.desc}
          </p>
        </div>
      </div>
    </article>
  </Reveal>
);

export default function Experience() {
  const [activeTab, setActiveTab] = useState("experience");

  return (
    <section
      id="experience"
      className="bg-bg py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader />

        <Reveal>
          <div className="mb-10 overflow-hidden rounded-xl border border-line bg-bgEditor">
            <div className="flex border-b border-line">
              {tabs.map((tab) => (
                <TabButton
                  key={tab.id}
                  label={tab.label}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <div className="transition-all duration-500">
          {activeTab === "experience" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {experience.map((item, index) => (
                <ExperienceCard
                  key={`${item.company}-${index}`}
                  item={item}
                />
              ))}
            </div>
          )}
                    {activeTab === "education" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {education.map((item, index) => (
                <EducationCard
                  key={`${item.school}-${index}`}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}