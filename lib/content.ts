import fs from "fs";
import path from "path";

export type Question = { n: number; text: string; hints: string[] };
export type Day = { date: string; questions: Question[] };

const CONTENT_DIR = path.join(process.cwd(), "content");

function parseDay(raw: string, fileDate: string): Day {
  const dateMatch = raw.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m);
  const date = dateMatch ? dateMatch[1] : fileDate;
  const body = raw.replace(/^---[\s\S]*?---/, "");
  const sections = body.split(/^##\s+/m).slice(1);
  const questions: Question[] = [];
  let n = 1;
  for (const s of sections) {
    const text = s.replace(/^Câu\s*\d+\s*\n+/, "").trim();
    if (!text) continue;
    const hintMatch = text.match(/\(([^()]{3,300})\)\s*$/);
    let display = text;
    let hints: string[] = [];
    if (hintMatch && hintMatch.index !== undefined) {
      hints = hintMatch[1]
        .split(/[,;]/)
        .map((h) => h.trim())
        .filter(Boolean);
      display = text.slice(0, hintMatch.index).trim();
    }
    questions.push({ n: n++, text: display, hints });
  }
  return { date, questions };
}

export function getDays(): Day[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) =>
      parseDay(
        fs.readFileSync(path.join(CONTENT_DIR, f), "utf8"),
        f.replace(/\.md$/, "")
      )
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getDay(date: string): Day | undefined {
  return getDays().find((d) => d.date === date);
}
