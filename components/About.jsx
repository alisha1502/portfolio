import { personalInfo, techStack } from "@/data/portfolio";
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiAngular, SiRedux, SiTailwindcss, SiMui,
  SiJest, SiGit, SiBootstrap
} from "react-icons/si";

// Map icon names to actual components
const ICON_MAP = {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiAngular, SiRedux, SiTailwindcss, SiMui,
  SiJest, SiGit, SiBootstrap
};

export default function About() {
  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <SectionHeader label="About Me" title="Who I Am" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {personalInfo.summary}
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Currently at <span className="text-blue-600 font-semibold">TripXL Holidays</span>,
              I focus on building high-performance Angular and React applications.
              I'm passionate about clean code, accessibility, and creating
              experiences that users love.
            </p>
            <div className="flex flex-wrap gap-3">
              <InfoBadge label="📍" value={personalInfo.location} />
              <InfoBadge label="💼" value="4+ Years Experience" />
              <InfoBadge label="🎓" value="MCA, Panjab University" />
            </div>
          </div>

          {/* Right — Tech Stack */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Tech Stack
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {techStack.map((tech) => {
                const Icon = ICON_MAP[tech.icon];
                return (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-blue-50 hover:shadow-md transition-all group"
                  >
                    {Icon && (
                      <Icon
                        size={32}
                        style={{ color: tech.color }}
                        className="group-hover:scale-110 transition-transform"
                      />
                    )}
                    <span className="text-xs text-gray-600 font-medium text-center">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function SectionHeader({ label, title }) {
  return (
    <div className="text-center mb-16">
      <p className="text-blue-600 font-mono text-sm uppercase tracking-widest mb-2">
        {label}
      </p>
      <h2 className="text-4xl font-black text-gray-900">{title}</h2>
      <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
    </div>
  );
}

function InfoBadge({ label, value }) {
  return (
    <span className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
      {label} {value}
    </span>
  );
}

export { SectionHeader };