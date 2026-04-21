import { experiences } from "@/data/portfolio";
import { SectionHeader } from "./About";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white px-6">
      <div className="max-w-4xl mx-auto">

        <SectionHeader label="Work History" title="Experience" />

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-100" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-12">

                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
                  {index + 1}
                </div>

                {/* Card */}
                <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {exp.role}
                      </h3>
                      <p className="text-blue-600 font-semibold">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap">
                        {exp.duration}
                      </span>
                      <p className="text-gray-400 text-xs mt-1">
                        📍 {exp.location}
                      </p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-600">
                        <span className="text-blue-500 mt-0.5 shrink-0">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}