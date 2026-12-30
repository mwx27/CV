export function EntryCard({
  children,
  density = "default",
}: {
  children: React.ReactNode;
  density?: "default" | "compact";
}) {
  const spacing = density === "compact" ? "mb-4" : "border-b border-accent pb-5 mb-5 last:border-b-0";
  return (
    <article
      className={`${spacing} last:mb-0`}
    >
      {children}
    </article>
  );
}
