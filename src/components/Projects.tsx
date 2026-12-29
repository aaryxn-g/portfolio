import Image from "next/image";
import ChartReveal from "@/components/ChartReveal";
import FairnessChart from "@/components/FairnessChart";
import ProjectCard from "@/components/ProjectCard";
import PropNetChart from "@/components/PropNetChart";
import Section from "@/components/Section";
import { PROJECTS } from "@/data/projects";
import { MALWARE } from "@/data/results";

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

        <ProjectCard project={PROJECTS.biomarkers} />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
          <ProjectCard project={PROJECTS.malware} stacked>
            <table className="w-full text-left text-base">
              <thead className="text-[0.9375rem] text-muted">
                <tr>
                  <th className="pb-2 font-normal">Model</th>
                  <th className="pb-2 text-right font-normal">Accuracy</th>
                  <th className="pb-2 pl-4 text-right font-normal">Rare variant caught</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {MALWARE.map((row, i) => (
                  <tr key={row.model} className={`border-t border-border ${i === 0 ? "text-accent" : ""}`}>
                    <th className="py-2.5 font-medium">{row.model}</th>
                    <td className="py-2.5 text-right">{row.accuracy.toFixed(1)}%</td>
                    <td className="py-2.5 pl-4 text-right">{row.variant1} of 30</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ProjectCard>

          <ProjectCard project={PROJECTS.metro} stacked>
            <Image
              src="/images/project-metro.jpg"
              alt="The app's map of the Tokyo Metro, with five colored lines"
              width={785}
              height={630}
              sizes="(min-width: 1024px) 26rem, 90vw"
              className="diagram-dark h-auto w-full max-w-md"
            />
          </ProjectCard>
        </div>
      </div>
    </Section>
  );
}
