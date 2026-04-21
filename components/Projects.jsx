// components/Projects.jsx
import { projects } from "@/data/portfolio";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { SectionHeader } from "./About";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">

        <SectionHeader label="My Work" title="Featured Projects" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1 flex flex-col">

      {/* Card Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-center">
        <span className="text-6xl">{project.emoji}</span>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {project.title}
        </h3>
        <p className="text-gray-500 text-sm mb-4 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Highlights */}
        <ul className="mb-4 space-y-1">
          {project.highlights.map((h) => (
            <li key={h} className="text-xs text-gray-500 flex gap-2">
              <span className="text-blue-500 mt-0.5">→</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          {project.github && (
            <a
            
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
            >
              <FiGithub size={16} /> GitHub
            </a>
          )}
          {project.live && (
            <a
            
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
            >
              <FiExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}