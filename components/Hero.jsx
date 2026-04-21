"use client"

import { personalInfo } from "@/data/portfolio";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Greeting */}
        <p className="text-blue-400 font-mono text-lg mb-4 tracking-widest uppercase">
          Hi there, I'm
        </p>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-black mb-4 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-light text-blue-300 mb-6">
          {personalInfo.title}
        </h2>

        {/* Tagline */}
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {personalInfo.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
          
            href="#projects"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-600/30"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-16">
            <a
          
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform"
          >
            <FiGithub size={24} />
          </a>
          <a
          
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform"
          >
            <FiLinkedin size={24} />
          </a>
          <a
          
            href={`mailto:${personalInfo.email}`}
            className="text-gray-400 hover:text-white transition-colors hover:scale-110 transform"
          >
            <FiMail size={24} />
          </a>
        </div>

        {/* Scroll indicator */}
        <a
        
          href="#about"
          className="text-gray-500 hover:text-blue-400 transition-colors animate-bounce inline-block"
        >
          <FiArrowDown size={28} />
        </a>

      </div>
    </section>
  );
}