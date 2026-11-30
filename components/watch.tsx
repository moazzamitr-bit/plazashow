import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { watch } from "@/lib/site";

export function Watch() {
  return (
    <section id="watch" className="scroll-mt-24 border-t border-white/10 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHeading eyebrow={watch.eyebrow} title={watch.title} text={watch.text} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {watch.channels.map((channel) => (
            <li key={channel.title} className="flex flex-col border border-white/10 bg-card p-6">
              <Icon name={channel.icon} className="text-brand" />
              <h3 className="mt-5 text-2xl font-extrabold">{channel.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{channel.text}</p>
              <p className="mt-6 border-t border-white/10 pt-4 text-sm text-brand">{channel.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
