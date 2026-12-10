#!/usr/bin/env python3
"""Sync interview questions from khay-bot's asked.json into content/*.md.

One-off / manual backfill. The cron job should use append_day.py instead
(append one day at a time).

Usage: python3 scripts/sync_from_asked.py [--asked /path/to/asked.json]
"""
import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "content")
DEFAULT_ASKED = "/home/ubuntu/.hermes/profiles/khay-bot/data/interview-questions/asked.json"


def write_day(date: str, questions: list[str]) -> None:
    lines = ["---", f'date: "{date}"', "---", ""]
    for i, q in enumerate(questions, 1):
        lines.append(f"## Câu {i}")
        lines.append("")
        lines.append(q.strip())
        lines.append("")
    path = os.path.join(CONTENT, f"{date}.md")
    os.makedirs(CONTENT, exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    os.replace(tmp, path)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--asked", default=DEFAULT_ASKED)
    args = ap.parse_args()
    with open(args.asked, encoding="utf-8") as f:
        data = json.load(f)
    for entry in data:
        write_day(entry["date"], entry["questions"])
    print(f"synced {len(data)} days -> {CONTENT}")


if __name__ == "__main__":
    sys.exit(main())
