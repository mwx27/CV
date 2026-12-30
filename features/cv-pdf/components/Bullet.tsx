import { Text, View } from "@react-pdf/renderer";
import { parseInline } from "@/content/inline";
import { ACCENT, s } from "../styles";
import { ExternalLinkIcon } from "./icons";
import { InlineText } from "./InlineText";

export function Bullet({ text }: { text: string }) {
  const endsWithLink = Boolean(parseInline(text).at(-1)?.href);
  return (
    <View style={s.bulletRow}>
      <Text style={s.bulletDot}>•</Text>
      <View style={s.bulletContent}>
        <Text style={s.bulletText}>
          <InlineText text={text} />
        </Text>
        {endsWithLink && <ExternalLinkIcon size={7} color={ACCENT} strokeWidth={2} />}
      </View>
    </View>
  );
}
