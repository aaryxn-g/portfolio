import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { SKILLS_CONTENT } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-28 px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="flex flex-col gap-6">
          <SectionLabel index={SKILLS_CONTENT.sectionLabel.index} label={SKILLS_CONTENT.sectionLabel.label} />
          <h2 className="flex flex-col font-display text-[clamp(2.25rem,6vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-tight text-foreground">
            {SKILLS_CONTENT.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        {SKILLS_CONTENT.groups.map((group) => (
          <Reveal key={group.label} className="mt-14">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-muted">{group.label}</h3>
            <dl className="mt-6 flex flex-col border-t border-border">
              {group.rows.map((row) => (
                <div
                  key={row.name}
                  className="grid gap-2 border-b border-border py-5 md:grid-cols-[16rem_1fr] md:gap-10"
                >
                  <dt className="text-sm font-medium uppercase tracking-wide text-foreground sm:text-base">{row.name}</dt>
                  <dd className="text-sm leading-relaxed text-muted sm:text-base">{row.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
