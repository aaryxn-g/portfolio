import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-center px-6 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.25rem)] italic leading-none tracking-tight">Nothing here</h1>
        <p className="mt-6 text-lg text-muted">This page doesn&apos;t exist, or the link has changed.</p>
        <Link href="/" className="mt-8 inline-block bg-foreground px-5 py-3 font-medium text-background transition-colors duration-200 hover:bg-accent">
          Go to the homepage
        </Link>
      </div>
    </main>
  );
}
