import {
  Hero,
  Experience,
  Skills,
  Research,
  Education,
  Projects,
  Contact,
  CookieConsent
} from "@/components/home";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      <Hero />
      <div id="projects">
        <Projects />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="research">
        <Research />
      </div>
      <div id="education">
        <Education />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <CookieConsent />
    </div>
  );
}
