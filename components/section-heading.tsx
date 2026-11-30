export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-3xl leading-tight font-extrabold sm:text-4xl">{title}</h2>
      {text ? (
        <p className="mt-4 text-base leading-8 text-muted-foreground">{text}</p>
      ) : null}
    </div>
  );
}
