import Image from "next/image";
import Section from "@/components/Section";
import { ACHIEVEMENTS, ACHIEVEMENT_PHOTOS, EARLIER_ROLES, LEADERSHIP } from "@/data/leadership";

export default function LeadershipAchievements() {
  return (
    <>
      <Section id="achievements" title="Competitions">
        <ol className="mt-10 border-b border-border sm:mt-14">
          {ACHIEVEMENTS.map((entry) => (
            <li
              key={entry.id}
              className="grid grid-cols-[4rem_1fr] gap-x-4 border-t border-border py-5 sm:grid-cols-[6rem_1fr_1.3fr] sm:gap-x-8"
            >
              <p className="font-display text-3xl italic leading-none text-accent">{entry.place}</p>
              <div>
                <h3 className="text-lg font-medium leading-snug text-foreground">{entry.name}</h3>
                <p className="mt-1 font-display text-lg italic text-muted">{entry.meta}</p>
              </div>
              <p className="col-start-2 mt-2 text-[1.0625rem] leading-relaxed text-foreground/90 sm:col-start-3 sm:mt-0">
                {entry.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          {ACHIEVEMENT_PHOTOS.map((photo) => (
            <div key={photo.src} className="photo relative w-full" style={{ aspectRatio: photo.ratio, flex: `${photo.ratio} 1 0%` }}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1200px) 34rem, (min-width: 640px) 45vw, 90vw" className="object-cover" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="leadership" title="Clubs">
        <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-2 md:gap-12">
          {LEADERSHIP.map((entry) => (
            <article key={entry.id}>
              <div className="photo relative aspect-[3/2] w-full">
                <Image
                  src={entry.image.src}
                  alt={entry.image.alt}
                  fill
                  sizes="(min-width: 1200px) 35rem, (min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-foreground">{entry.role}</h3>
              <p className="mt-1 font-display text-lg italic text-muted">{entry.date}</p>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-foreground/90">{entry.text}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-medium text-foreground">Earlier roles</h3>
        <dl className="mt-3">
          {EARLIER_ROLES.map((row) => (
            <div key={row.years} className="grid gap-x-8 border-t border-border py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="text-base text-muted">{row.years}</dt>
              <dd className="text-base text-foreground/90">{row.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
