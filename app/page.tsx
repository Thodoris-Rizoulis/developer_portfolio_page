import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import WorkExperience from "@/components/WorkExperience";
import BackToTop from "@/components/BackToTop";
import { Experience, PageInfo, Project, Service, Skill, Social } from "@/typings";
import { fetchPageInfo } from "@/utils/fetchPageInfo";
import { fetchExperiences } from "@/utils/fetchExperiences";
import { fetchSkills } from "@/utils/fetchSkills";
import { fetchProjects } from "@/utils/fetchProjects";
import { fetchServices } from "@/utils/fetchServices";
import { fetchSocials } from "@/utils/fetchSocials copy";

export const dynamic = "force-dynamic";

export default async function Home() {
  const socials: Social[] = await fetchSocials();
  const pageInfo: PageInfo = await fetchPageInfo();
  const experiences: Experience[] = await fetchExperiences();
  const skills: Skill[] = await fetchSkills();
  const projects: Project[] = await fetchProjects();
  const services: Service[] = await fetchServices();

  return (
    <div className="bg-[rgb(36,36,36)] text-white h-screen md:snap-y md:snap-mandatory overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A] scroll-pt-20">
      <Header socials={socials} />
      <section id="hero" className="snap-start">
        <Hero pageInfo={pageInfo} />
      </section>
      {services.length > 0 && (
        <section id="services" className="snap-start">
          <Services services={services} />
        </section>
      )}
      <section id="projects" className="snap-center">
        <Projects projects={projects} />
      </section>
      <section id="about" className="snap-center">
        <About pageInfo={pageInfo} />
      </section>
      <section id="experience" className="snap-center">
        <WorkExperience experiences={experiences} />
      </section>
      <section id="skills" className="snap-center">
        <Skills skills={skills} />
      </section>
      <section id="contact" className="snap-center">
        <Contact pageInfo={pageInfo} />
      </section>
      <BackToTop />
    </div>
  );
}
