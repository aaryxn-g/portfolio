import Image from "next/image";
import { GITHUB_URL } from "@/data/social";
import { LINKEDIN_URL, RESUME_URL } from "@/data/contact";
import { HERO_CONTENT } from "@/data/hero";

const LINK =
  "border-b border-foreground/40 pb-0.5 text-foreground transition-colors duration-200 hover:border-accent hover:text-accent";

export default function Hero() {
  const { firstName, lastName, description, now, highlights, image } = HERO_CONTENT;

  return (
    <section id="hero" className="px-6 pt-28 sm:px-10 sm:pt-36 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1fr_minmax(12rem,19rem)] md:items-end md:gap-14">
          <div>
            <h1 className="font-display text-[clamp(3.5rem,11vw,8rem)] font-medium uppercase leading-[0.9] tracking-tight text-foreground">
              <span className="block">{firstName}</span>
              <span className="block">{lastName}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground sm:text-xl">{description}</p>
            <p className="mt-4 max-w-xl font-display text-xl italic leading-relaxed text-accent sm:text-[1.4rem]">{now}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-7 text-base font-medium">
              <a
                href={RESUME_URL}
                className="bg-foreground px-5 py-3 text-background transition-colors duration-200 hover:bg-accent"
              >
                Resume (PDF)
              </a>
              <a href={GITHUB_URL} className={LINK}>
                GitHub
              </a>
              <a href={LINKEDIN_URL} className={LINK}>
                LinkedIn
              </a>
            </div>
          </div>

          <Image
            src={image.src}
            alt={image.alt}
            width={1029}
            height={1198}
            priority
            sizes="(min-width: 768px) 19rem, 90vw"
            className="aspect-square w-full object-cover object-[50%_70%] md:aspect-auto"
          />
        </div>

        <ul className="mt-14 border-b border-border sm:mt-16">
          {highlights.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group grid gap-x-8 border-t border-border py-4 transition-colors duration-300 hover:bg-accent/10 sm:grid-cols-[14rem_1fr] sm:items-baseline"
              >
                <span className="font-display text-2xl italic text-accent sm:text-[1.75rem]">{item.value}</span>
                <span className="text-lg text-foreground decoration-1 underline-offset-4 group-hover:underline">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
