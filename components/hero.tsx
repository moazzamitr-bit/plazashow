import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { Countdown } from "@/components/countdown";
import { CarMark } from "@/components/icons";
import {
  LAUNCH_DATE,
  LAUNCH_DATE_LABEL,
  POSTER,
  countdownCopy,
  ribbon,
  site,
} from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      className="lg:grid lg:min-h-[100svh] lg:grid-cols-[minmax(22rem,34rem)_minmax(0,1fr)] lg:grid-rows-[1fr_auto]"
    >
      <div className="relative bg-black lg:order-2">
        <div className="relative aspect-video lg:absolute lg:inset-0 lg:aspect-auto">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,106,19,0.16),transparent_58%)]"
          />
          <Image
            src={POSTER.src}
            alt={POSTER.alt}
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-contain object-center"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent" />
        </div>
      </div>
      <div className="relative flex flex-col justify-center px-5 py-12 sm:px-8 lg:order-1 lg:px-12 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-6 hidden lg:block">
          <span className="absolute start-0 top-0 size-10 border-s border-t border-brand/80" />
          <span className="absolute end-0 bottom-0 size-10 border-e border-b border-brand/70" />
        </div>
        <div className="plaza-rise relative">
          <CarMark />
          <p
            lang="en"
            dir="ltr"
            className="mt-5 font-display text-sm font-semibold tracking-[0.42em] text-brand italic"
          >
            {site.nameEn}
          </p>
          <h1 className="mt-3 text-5xl leading-[1.15] font-black sm:text-6xl">{site.nameFa}</h1>
          <p className="mt-4 max-w-md text-lg leading-8 text-foreground">{site.tagline}</p>
          <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">{site.support}</p>
          <div className="mt-5 h-px w-40 bg-gradient-to-l from-brand to-transparent" />
        </div>
        <div className="plaza-rise delay-2 relative mt-6">
          <span className="inline-flex items-center gap-2 border border-brand/40 bg-brand/10 px-3 py-1 text-sm text-brand">
            <span className="size-1.5 rounded-full bg-brand shadow-[0_0_12px_#ff6a13]" />
            {site.badge}
          </span>
        </div>
        <div className="plaza-rise delay-3 relative mt-6 max-w-md">
          <Countdown
            targetIso={LAUNCH_DATE}
            label={LAUNCH_DATE_LABEL}
            prefix={countdownCopy.prefix}
            units={countdownCopy}
            expiredLabel={countdownCopy.expired}
          />
        </div>
        <div className="plaza-rise delay-4 relative mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#notify" className={cn(buttonVariants({ size: "xl" }), "w-full sm:w-auto")}>
            {site.notifyCta}
          </a>
          <a
            href="#teaser"
            className={cn(
              buttonVariants({ variant: "outline", size: "xl" }),
              "w-full sm:w-auto",
            )}
          >
            {site.teaserCta}
          </a>
        </div>
      </div>
      <div className="border-y border-white/10 bg-black/50 lg:order-3 lg:col-span-2">
        <ul className="mx-auto flex w-full max-w-6xl gap-x-8 gap-y-2 overflow-x-auto px-5 py-3 text-sm whitespace-nowrap text-muted-foreground">
          {ribbon.map((word) => (
            <li key={word} className="inline-flex items-center gap-8">
              <span>{word}</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-brand" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
