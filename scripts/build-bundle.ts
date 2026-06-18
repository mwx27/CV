import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { buildKnowledgeBundle } from "@/lib/knowledge/bundle";

// Local-only artifact generator: writes the AI knowledge bundle to disk so it
// can be pasted into the n8n "Ask my CV" workflow. The output embeds the
// private inventories, so it lives under /n8n/ (gitignored) — never committed.
async function main() {
  const { markdown, inventoryCount } = await buildKnowledgeBundle();

  const now = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(
    now.getDate(),
  )}T${p(now.getHours())}${p(now.getMinutes())}`;
  const outDir = path.join(process.cwd(), "n8n");
  const outPath = path.join(outDir, `knowledge-bundle-${stamp}.md`);
  await mkdir(outDir, { recursive: true });
  await writeFile(outPath, markdown, "utf-8");

  console.log(
    `Wrote ${outPath} — ${markdown.length} chars, ${inventoryCount} inventor${
      inventoryCount === 1 ? "y" : "ies"
    }.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
