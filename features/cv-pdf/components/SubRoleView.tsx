import { Text, View, Image } from "@react-pdf/renderer";
import type { CVData, CVSubRole } from "@/content/types";
import { s } from "../styles";
import { Bullet } from "./Bullet";
import { ChipIcon } from "./icons";
import { OptionalLink } from "./OptionalLink";

export type RoleLabels = Pick<CVData["labels"], "techStack" | "aiTool">;

export function SubRoleView({ sub, labels, divider = true }: { sub: CVSubRole; labels: RoleLabels; divider?: boolean }) {
  return (
    <View style={divider ? s.subRole : s.subRolePlain}>
      <View style={s.subRoleHeader}>
        <View style={{ flex: 1 }}>
          <Text>
            <Text style={s.subRoleCompany}>
              <OptionalLink src={sub.companyUrl} style={s.companyLink}>{sub.company}</OptionalLink>
              {sub.period ? " " : ""}
            </Text>
            {sub.period && <Text style={s.subRolePeriod}>({sub.period})</Text>}
          </Text>
          {sub.details && sub.details.length > 0 && (
            <Text style={s.subRolePeriod}>{sub.details.join(" • ")}</Text>
          )}
          {sub.bullets.map((b, i) => <Bullet key={i} text={b} />)}
          {sub.techStack && (
            <Text style={s.subTechStack}>
              <Text style={s.techStackLabel}>{labels.techStack} </Text>
              {sub.techStack}
            </Text>
          )}
          {sub.aiTool && (
            <View style={s.aiRow}>
              <ChipIcon size={8} />
              <Text style={s.aiRowLabel}>{labels.aiTool} </Text>
              <Text style={s.aiRowText}>{sub.aiTool}</Text>
            </View>
          )}
        </View>
        {sub.logo && (
          <OptionalLink src={sub.companyUrl} style={s.logoLink}>
            <Image src={sub.logo} style={s.logo} />
          </OptionalLink>
        )}
      </View>
    </View>
  );
}
