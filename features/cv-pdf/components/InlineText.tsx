import { Link, Text } from "@react-pdf/renderer";
import { parseInline } from "@/content/inline";
import { s } from "../styles";

export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((sp, i) => {
        return sp.href ? (
          <Link key={i} src={sp.href} style={s.accentLink}>
            {sp.text}
          </Link>
        ) : (
          <Text key={i} style={sp.bold ? { fontWeight: 700 } : {}}>
            {sp.text}
          </Text>
        );
      })}
    </>
  );
}
