import { parseInline } from "@/content/inline";

export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((s, i, spans) =>
        s.href ? (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:underline"
          >
            {s.text}
            {i === spans.length - 1 && " ↗"}
          </a>
        ) : s.bold ? (
          <strong key={i} className="font-bold">
            {s.text}
          </strong>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </>
  );
}
