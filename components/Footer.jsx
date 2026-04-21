import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-500 py-8 text-center text-sm px-6">
      <p>
        Designed & Built by{" "}
        <span className="text-blue-400 font-semibold">
          {personalInfo.name}
        </span>
      </p>
      <p className="mt-1">
        Built with Next.js 15 + Tailwind CSS v4
      </p>
    </footer>
  );
}