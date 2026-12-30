import { InlineText } from "./InlineText";
import { MainSectionTitle } from "./MainSectionTitle";

export function MainSection({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <MainSectionTitle rule={!intro}>{title}</MainSectionTitle>
      {intro && (
        <p className="mb-5 border-b-[3px] border-accent pb-1 text-xs leading-relaxed text-ai">
          <InlineText text={intro} />
        </p>
      )}
      <section>{children}</section>
    </>
  );
}
