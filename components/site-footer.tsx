import { CarMark, Icon } from "@/components/icons";
import { footer, nav, site, socialLinks } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_0.8fr_1.2fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-3">
            <CarMark className="h-6 w-20" />
            <span className="flex flex-col leading-none">
              <span className="font-extrabold">{site.nameFa}</span>
              <span
                lang="en"
                dir="ltr"
                className="font-display text-xs font-semibold tracking-[0.28em] text-brand italic"
              >
                {site.nameEn}
              </span>
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">{footer.blurb}</p>
        </div>
        <nav aria-label={footer.navLabel}>
          <h2 className="text-sm font-bold">{footer.navLabel}</h2>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-muted-foreground hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold">{footer.socialLabel}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 border border-white/10 px-3 text-sm hover:border-brand/60 hover:text-brand"
                >
                  <Icon name={link.icon} className="size-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-6 text-muted-foreground">
            پیوند شبکه‌ها نمونه است و باید با نشانی واقعی صفحه‌ها عوض شود.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs leading-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.rights}</p>
          <p className="max-w-xl">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
