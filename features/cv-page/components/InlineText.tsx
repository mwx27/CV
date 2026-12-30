import { parseInline } from "@/content/inline";

export function InlineText({ text, accentLinks }: { text: string; accentLinks?: boolean }) {
  return (
    <>
      {parseInline(text).map((s, i) =>
        s.href ? (
          <a
            key={i}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              accentLinks
                ? "font-semibold text-accent hover:underline"
                : `underline decoration-1 underline-offset-2 hover:text-accent transition-colors${s.bold ? " font-bold" : ""}`
            }
          >
            {s.text}
            {accentLinks && " ↗"}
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
