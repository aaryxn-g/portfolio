import Image from "next/image";
import Section from "@/components/Section";
import { ABOUT_CONTENT } from "@/data/about";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-14 lg:gap-20">
        <div className="photo relative aspect-[4/5] w-[70%] md:w-full">
          <Image
            src={ABOUT_CONTENT.image.src}
            alt={ABOUT_CONTENT.image.alt}
            fill
            sizes="(min-width: 768px) 17rem, 65vw"
            className="object-cover"
            style={{ objectPosition: "50% 45%" }}
          />
        </div>
        <div>
          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-foreground sm:text-xl">
            {ABOUT_CONTENT.paragraphs.map((text, i) => (
              <p key={text} className={i === 0 ? "font-display text-[1.45rem] leading-snug sm:text-[1.8rem]" : "text-muted"}>
                {text}
              </p>
            ))}
          </div>
          <dl className="mt-10">
            {ABOUT_CONTENT.facts.map((row) => (
              <div key={row.name} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="text-base font-medium text-foreground">{row.name}</dt>
                <dd className="text-base leading-relaxed text-muted">{row.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
