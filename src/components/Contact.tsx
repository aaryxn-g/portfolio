import Section from "@/components/Section";
import { EMAIL, LINKEDIN_URL, RESUME_URL } from "@/data/contact";
import { GITHUB_URL } from "@/data/social";

const LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Resume (PDF)", href: RESUME_URL },
];

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        I&apos;m interested in machine learning research and engineering. Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="mt-6 inline-block font-display text-[clamp(1.35rem,4.6vw,3.25rem)] leading-tight text-foreground underline decoration-1 underline-offset-8 transition-colors duration-200 hover:text-accent"
      >
        {EMAIL}
      </a>
      <footer className="mt-16 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 border-t border-border py-8 text-base text-muted">
        <p>Aaryan Gupta, Dubai</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors duration-200 hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </Section>
  );
}
