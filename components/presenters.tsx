import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { POSTER, presenters } from "@/lib/site";

export function Presenters() {
  return (
    <section id="presenters" className="scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHeading
          eyebrow={presenters.eyebrow}
          title={presenters.title}
          text={presenters.text}
        />
        <p className="mt-4 text-sm text-muted-foreground md:hidden">{presenters.swipeHint}</p>
        <ul className="-mx-5 mt-8 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {presenters.cards.map((card, index) => (
            <li
              key={`${card.role}-${index}`}
              className="w-[78%] shrink-0 snap-start border border-white/10 bg-card md:w-auto"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <Image
                  src={POSTER.src}
                  alt=""
                  width={POSTER.width}
                  height={POSTER.height}
                  sizes="(max-width: 768px) 78vw, 22vw"
                  className={
                    card.mysterious
                      ? "absolute h-[190%] w-auto max-w-none brightness-75"
                      : "absolute h-[190%] w-auto max-w-none"
                  }
                  style={{ left: card.crop.left, top: card.crop.top }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black from-10% via-black/35 to-black/10" />
                {card.mysterious ? (
                  <span
                    lang="en"
                    dir="ltr"
                    className="pointer-events-none absolute inset-0 grid place-items-center font-display text-7xl font-bold text-brand/90 italic"
                  >
                    ?
                  </span>
                ) : null}
              </div>
              <div className="border-t border-white/10 p-4">
                <h3 className={card.mysterious ? "text-lg font-bold text-brand" : "text-lg font-bold"}>
                  {card.role}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{card.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
