import { Link, Text } from "@react-pdf/renderer";
import { parseInline } from "@/content/inline";
import { s } from "../styles";

export function InlineText({ text, accentLinks }: { text: string; accentLinks?: boolean }) {
  return (
    <>
      {parseInline(text).map((sp, i) => {
        const weight = sp.bold ? { fontWeight: 700 as const } : {};
        return sp.href ? (
          <Link key={i} src={sp.href} style={accentLinks ? s.accentLink : [s.inlineLink, weight]}>
            {sp.text}
          </Link>
        ) : (
          <Text key={i} style={weight}>
            {sp.text}
          </Text>
        );
      })}
    </>
  );
}
