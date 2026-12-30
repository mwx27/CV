import { InlineText } from "./InlineText";
import { MainSectionTitle } from "./MainSectionTitle";

export function MainSection({
  title,
  titleNote,
  intro,
  children,
}: {
  title: string;
  titleNote?: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <MainSectionTitle rule={!intro}>
        {title}
        {titleNote && (
          <>
            {" "}
            {/* Antonio has taller capitals than Bebas Neue: 0.8145em matches the title height. */}
            <span className="inline-block font-[family-name:var(--font-display-light)] text-[0.8145em] font-light leading-none tracking-[0.02em]">({titleNote})</span>
          </>
        )}
      </MainSectionTitle>
      {intro && (
        <p className="mb-5 border-b-[3px] border-accent pb-1 text-xs font-semibold leading-relaxed text-ai">
          <InlineText text={intro} />
        </p>
      )}
      <section>{children}</section>
    </>
  );
}
