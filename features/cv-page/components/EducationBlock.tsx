import type { CVData, CVEducationEntry } from "@/content/types";
import { EntryCard } from "./EntryCard";
import { MetaText } from "./MetaText";

function EducationItem({ entry }: { entry: CVEducationEntry }) {
  return (
    <EntryCard density="compact">
      <h3 className="text-base sm:text-lg font-bold">
        {entry.degree}, {entry.school} <MetaText>{entry.period}</MetaText>
      </h3>
      {entry.details?.map((d, i) => (
        <p key={i} className="mt-1 text-sm leading-snug">
          {d}
        </p>
      ))}
    </EntryCard>
  );
}

export function EducationBlock({ data }: { data: CVData }) {
  return (
    <>
      {data.education.map((e) => (
        <EducationItem key={e.degree + e.school} entry={e} />
      ))}
    </>
  );
}
