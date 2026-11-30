import { SectionHeading } from "@/components/section-heading";
import { about } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} text={about.lead} />
          <div className="space-y-5 text-base leading-8 text-foreground/90">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2">
          {about.pillars.map((pillar, index) => (
            <li key={pillar.title} className="border border-white/10 bg-card p-5">
              <span
                dir="ltr"
                className="font-display text-sm font-semibold tracking-[0.2em] text-brand italic"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{pillar.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
