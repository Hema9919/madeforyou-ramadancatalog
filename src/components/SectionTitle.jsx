export default function SectionTitle({ title, subtitle, num }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-bold sm:text-4xl">
        {title}
        {num ? ` (${num})` : ""}
      </h2>{" "}
      {subtitle && <p className="mt-1 text-navy/70">{subtitle}</p>}
      <span className="mt-3 block h-1 w-16 rounded-full bg-gold" />
    </div>
  );
}
