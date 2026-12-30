import { Text } from "@react-pdf/renderer";
import type { CVRole } from "@/content/types";
import { s } from "../styles";
import { resolveLogos } from "../resolveLogos";
import { InlineText } from "./InlineText";
import { RoleView } from "./RoleView";
import type { RoleLabels } from "./SubRoleView";

/** A titled experience block: section heading followed by its list of roles. */
export function ExperienceSection({
  title,
  titleNote,
  intro,
  roles,
  labels,
  origin,
}: {
  title: string;
  titleNote?: string;
  intro?: string;
  roles: CVRole[];
  labels: RoleLabels;
  origin: string;
}) {
  return (
    <>
      <Text style={intro ? [s.sectionTitle, s.sectionTitleFlush] : s.sectionTitle}>
        {title}
        {titleNote ? <Text style={s.sectionTitleNote}> ({titleNote})</Text> : null}
      </Text>
      {intro ? (
        <Text style={s.sectionIntro}>
          <InlineText text={intro} />
        </Text>
      ) : null}
      {roles.map((r, i) => (
        <RoleView
          key={i}
          role={resolveLogos(r, origin)}
          labels={labels}
          isLastOnPage={i === roles.length - 1 || roles[i + 1].pdfPageBreakBefore}
        />
      ))}
    </>
  );
}
