import Image from "next/image";
import Section from "@/components/Section";
import { EXPERIENCE } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="mt-10 flex flex-col gap-10 sm:mt-14">
        {EXPERIENCE.map((entry) => (
          <li
            key={entry.id}
            className="grid gap-6 border-t border-border pt-8 sm:grid-cols-[14rem_1fr] sm:gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14"
          >
            <div>
              <h3 className="font-display text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
                {entry.role}
              </h3>
              <p className="mt-2 font-display text-lg italic text-muted">
                {entry.organization}, {entry.date}
              </p>
              <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-foreground/90">{entry.text}</p>
            </div>
            <div className="photo relative aspect-[4/3] w-full sm:order-first">
              <Image
                src={entry.image.src}
                alt={entry.image.alt}
                fill
                sizes="(min-width: 1024px) 19rem, (min-width: 640px) 14rem, 90vw"
                className="object-cover"
                style={{ objectPosition: entry.image.position }}
              />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
