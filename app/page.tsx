import { About } from "@/components/about";
import { FormatSection } from "@/components/format-section";
import { Hero } from "@/components/hero";
import { NotifyForm } from "@/components/notify-form";
import { Presenters } from "@/components/presenters";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Teaser } from "@/components/teaser";
import { Watch } from "@/components/watch";
import { POSTER, SITE_URL, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TVSeries",
  name: site.nameFa,
  alternateName: site.nameEn,
  inLanguage: "fa",
  genre: ["Automotive", "Entertainment"],
  description: site.description,
  image: `${SITE_URL}${POSTER.src}`,
  url: SITE_URL,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="content">
        <Hero />
        <About />
        <Presenters />
        <FormatSection />
        <Watch />
        <Teaser />
        <NotifyForm />
      </main>
      <SiteFooter />
    </>
  );
}
