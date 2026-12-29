import Image from "next/image";
import ChartReveal from "@/components/ChartReveal";
import FairnessChart from "@/components/FairnessChart";
import ProjectCard from "@/components/ProjectCard";
import PropNetChart from "@/components/PropNetChart";
import Section from "@/components/Section";
import { PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <div className="mt-10 flex flex-col gap-16 sm:mt-14 sm:gap-20">
        <ProjectCard project={PROJECTS.propnet}>
          <ChartReveal>
            <PropNetChart />
          </ChartReveal>
        </ProjectCard>

        <ProjectCard project={PROJECTS.fairness}>
          <ChartReveal>
            <FairnessChart />
          </ChartReveal>
        </ProjectCard>

        <ProjectCard project={PROJECTS.biomarkers} />

        <ProjectCard project={PROJECTS.quantum}>
          <figure className="figure">
            <Image
              src="/images/project-quantum.jpg"
              alt="Two diagrams: agents acting on a shared quantum state, and one agent teleporting a qubit to another using an entangled pair and ordinary messages."
              width={881}
              height={435}
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="diagram-dark h-auto w-full"
            />
            <figcaption>Two ways agents can use shared entanglement.</figcaption>
          </figure>
        </ProjectCard>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
          <ProjectCard project={PROJECTS.malware} stacked />
          <ProjectCard project={PROJECTS.metro} stacked />
        </div>
      </div>
    </Section>
  );
}
