import type { ReactNode } from "react";

/** Shared section shell: same width, spacing and heading everywhere. */
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 px-6 pt-20 sm:px-10 sm:pt-28 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <h2
          id={`${id}-title`}
          className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-medium leading-none tracking-tight text-foreground"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
