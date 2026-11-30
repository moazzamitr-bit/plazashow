"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { CarMark, Icon } from "@/components/icons";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const main = document.getElementById("content");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-background/90 backdrop-blur-md"
          : "bg-gradient-to-b from-black/75 to-transparent",
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-10 focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-foreground"
      >
        پرش به محتوا
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="inline-flex items-center gap-2.5" onClick={close}>
          <CarMark className="h-6 w-20" />
          <span className="flex flex-col leading-none">
            <span className="text-[0.95rem] font-extrabold">{site.nameFa}</span>
            <span
              lang="en"
              dir="ltr"
              className="font-display text-[0.68rem] font-semibold tracking-[0.28em] text-brand italic"
            >
              {site.nameEn}
            </span>
          </span>
        </a>
        <nav aria-label="بخش‌های صفحه" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/90 transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#notify"
            className={cn(buttonVariants({ size: "lg" }), "hidden h-10 px-4 lg:inline-flex")}
          >
            {site.notifyCta}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-11 lg:hidden")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
            <span className="sr-only">{open ? "بستن منو" : "باز کردن منو"}</span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="بخش‌های صفحه"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-background/95 px-6 py-6 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {nav.map((item, index) => (
                <li key={item.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={close}
                    className="block border-b border-white/10 py-4 text-2xl font-bold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#notify"
              onClick={close}
              className={cn(buttonVariants({ size: "xl" }), "mt-8 w-full")}
            >
              {site.notifyCta}
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
