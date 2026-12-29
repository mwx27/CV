export interface InlineSpan {
  text: string;
  bold: boolean;
  /** Set for `[text](url)` spans; `[**text**](url)` is a bold link. */
  href?: string;
}

/**
 * Splits a CV string into renderable spans. Supports `**bold**` and
 * markdown-style links `[text](url)` (link text may itself be `**bold**`).
 */
export function parseInline(text: string): InlineSpan[] {
  const parts: InlineSpan[] = [];
  const regex = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index), bold: false });
    }
    if (match[1] !== undefined) {
      const bold = /^\*\*[^*]+\*\*$/.test(match[1]);
      parts.push({ text: bold ? match[1].slice(2, -2) : match[1], bold, href: match[2] });
    } else {
      parts.push({ text: match[3], bold: true });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), bold: false });
  }
  return parts;
}
