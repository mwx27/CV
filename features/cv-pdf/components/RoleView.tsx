import { Text, View, Image } from "@react-pdf/renderer";
import type { CVRole } from "@/content/types";
import { s } from "../styles";
import { Bullet } from "./Bullet";
import { OptionalLink } from "./OptionalLink";
import { SubRoleView, type RoleLabels } from "./SubRoleView";

export function RoleView({
  role,
  labels,
  isLastOnPage,
}: {
  role: CVRole;
  labels: RoleLabels;
  isLastOnPage?: boolean;
}) {
  return (
    <View style={isLastOnPage ? [s.entry, s.entryLast] : s.entry} break={role.pdfPageBreakBefore}>
      <View style={s.entryHeader}>
        <View style={s.entryHeaderMain}>
          <Text>
            <Text style={s.roleTitle}>{role.title} </Text>
            <Text style={s.rolePeriod}>
              ({role.period}{role.employmentType ? `, ${role.employmentType}` : ""})
            </Text>
          </Text>
          {role.company && (
            <Text style={s.company}>
              <OptionalLink src={role.companyUrl} style={s.companyLink}>{role.company}</OptionalLink>
            </Text>
          )}
          {role.bullets?.map((b, i) => <Bullet key={i} text={b} />)}
        </View>
        {role.logo && (
          <OptionalLink src={role.companyUrl} style={s.logoLink}>
            <Image src={role.logo} style={role.logoSize === "lg" ? s.logoLg : s.logo} />
          </OptionalLink>
        )}
      </View>
      {role.subRolesLayout === "columns" ? (
        <View style={s.subRoleColumns} wrap={false}>
          {role.subRoles?.map((sr) => (
            <View key={sr.company} style={s.subRoleColumn}>
              <SubRoleView sub={sr} labels={labels} divider={false} />
            </View>
          ))}
        </View>
      ) : (
        role.subRoles?.map((sr) => <SubRoleView key={sr.company} sub={sr} labels={labels} />)
      )}
      {role.techStack && (
        <Text style={s.techStack}>
          <Text style={s.techStackLabel}>{labels.techStack} </Text>
          {role.techStack}
        </Text>
      )}
    </View>
  );
}
