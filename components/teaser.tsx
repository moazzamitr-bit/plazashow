import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { POSTER, TEASER_EMBED_URL, teaser } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Teaser() {
  return (
    <section id="teaser" className="scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHeading eyebrow={teaser.eyebrow} title={teaser.title} text={teaser.text} />
        <div className="relative mt-10 aspect-video overflow-hidden border border-white/10 bg-black">
          {TEASER_EMBED_URL ? (
            <iframe
              src={TEASER_EMBED_URL}
              title="تیزر پلازا شو"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <>
              <Image
                src={POSTER.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 72rem, 100vw"
                className="object-cover opacity-40"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/45 px-6 text-center">
                <div className="grid size-16 place-items-center rounded-full border border-brand text-brand">
                  <Icon name="play" className="ms-0.5 size-6" />
                </div>
                <p className="text-lg font-bold">{teaser.soon}</p>
                <p className="text-sm text-muted-foreground">{teaser.frameLabel}</p>
                <a href="#notify" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
                  {teaser.cta}
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
