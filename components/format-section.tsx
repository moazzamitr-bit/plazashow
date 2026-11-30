import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { format } from "@/lib/site";

export function FormatSection() {
  return (
    <section id="format" className="scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHeading eyebrow={format.eyebrow} title={format.title} text={format.text} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {format.items.map((item) => (
            <li key={item.title} className="border border-white/10 bg-card p-5">
              <Icon name={item.icon} className="text-brand" />
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
