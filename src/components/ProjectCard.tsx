import type { ReactNode } from "react";
import type { ProjectEntry } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectEntry;
  /** Chart, table or image. Sits beside the text, or below it when `stacked`. */
  children?: ReactNode;
  stacked?: boolean;
}

export default function ProjectCard({ project, children, stacked = false }: ProjectCardProps) {
  return (
    <article
      id={project.id}
      className={`grid scroll-mt-28 content-start gap-8 border-t border-border pt-8 ${
        stacked ? "" : "lg:grid-cols-2 lg:items-start lg:gap-16"
      }`}
    >
      <div className={children || stacked ? undefined : "lg:contents"}>
        <div>
          <h3
            className={`font-display font-medium leading-tight tracking-tight text-foreground ${
              stacked ? "text-2xl" : "text-[clamp(1.6rem,3vw,2.25rem)]"
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-2 text-base text-muted">{project.meta}</p>
        </div>
        <div>
          <div className={`flex max-w-2xl flex-col gap-4 text-[1.0625rem] leading-relaxed text-foreground/90 ${children || stacked ? "mt-5" : "mt-5 lg:mt-1"}`}>
            {project.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <p className="mt-5 max-w-xl text-[0.9375rem] text-muted">{project.technologies}</p>
          {project.link ? (
            <a
              href={project.link.href}
              className="mt-5 inline-block border-b border-foreground/40 pb-0.5 font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {project.link.label}
            </a>
          ) : null}
        </div>
      </div>
      {children}
    </article>
  );
}
