import Image from "next/image";
import Section from "@/components/Section";
import { ABOUT_CONTENT } from "@/data/about";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-[18rem_1fr] md:items-center md:gap-12 lg:items-start lg:grid-cols-[23rem_1fr] lg:gap-16">
        <figure>
          <div className="photo relative aspect-[6/5] w-full">
            <Image
              src={ABOUT_CONTENT.image.src}
              alt={ABOUT_CONTENT.image.alt}
              fill
              sizes="(min-width: 1024px) 23rem, (min-width: 768px) 18rem, 90vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-[0.9375rem] text-muted">{ABOUT_CONTENT.image.caption}</figcaption>
        </figure>
        <div>
          <div className="flex max-w-3xl flex-col gap-4 text-lg leading-relaxed text-foreground sm:text-xl">
            {ABOUT_CONTENT.paragraphs.map((text, i) => (
              <p key={text} className={i === 0 ? "font-display text-[1.45rem] leading-snug sm:text-[1.8rem]" : "text-muted"}>
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
      <dl className="mt-12 md:mt-14">
        {ABOUT_CONTENT.facts.map((row) => (
          <div key={row.name} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[11rem_1fr]">
            <dt className="text-base font-medium text-foreground">{row.name}</dt>
            <dd className="text-base leading-relaxed text-muted">{row.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
