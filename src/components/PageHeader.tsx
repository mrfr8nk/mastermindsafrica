import { SectionHeader } from "@/components/SectionHeader";

export function PageHeader({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="absolute inset-0 grid-bg opacity-70" aria-hidden="true" />
      <div className="container-wide relative py-16 lg:py-24">
        <SectionHeader
          {...(index ? { index } : {})}
          eyebrow={eyebrow}
          title={title}
          {...(description ? { description } : {})}
        />
      </div>
    </section>
  );
}
