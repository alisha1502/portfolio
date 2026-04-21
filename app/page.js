import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Alisha Banka — Frontend Engineer",
  description:
    "Frontend Engineer with 4+ years experience in React, Angular, Next.js and TypeScript. Based in Gurgaon, India.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}