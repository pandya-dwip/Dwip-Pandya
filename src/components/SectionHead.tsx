// Shared section header: index, label and an oversized title.
export default function SectionHead({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <header className="mb-14 md:mb-20">
      <div data-draw className="h-px w-full origin-left bg-current opacity-20" />
      <div className="label flex justify-between gap-6 pt-3 opacity-70">
        <span>
          [ {index} ] {label}
        </span>
        <span className="hidden text-right sm:block">{aside}</span>
      </div>
      <h2 data-reveal="lines" className="display mt-6 text-[clamp(3.5rem,12vw,12rem)] uppercase">
        {title}
      </h2>
    </header>
  );
}
