#!/usr/bin/env python3
"""Append one day of interview questions and (optionally) push to GitHub.

Usage:
  python3 scripts/append_day.py YYYY-MM-DD "Câu 1 (hint A, hint B)" "Câu 2" [--push]

Also upserts the date entry into khay-bot's asked.json (dedupe source of the
daily cron job) unless ASKED_PATH is set to an empty string.
"""
import argparse
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "content")
DEFAULT_ASKED = "/home/ubuntu/.hermes/profiles/khay-bot/data/interview-questions/asked.json"


def write_day_file(date: str, questions: list[str]) -> str:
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
    return path


def upsert_asked(date: str, questions: list[str]) -> None:
    asked = os.environ.get("ASKED_PATH", DEFAULT_ASKED)
    if not asked or not os.path.isdir(os.path.dirname(asked)):
        return
    data = []
    if os.path.exists(asked):
        with open(asked, encoding="utf-8") as f:
            data = json.load(f)
    data = [e for e in data if e.get("date") != date]
    data.append({"date": date, "questions": questions})
    tmp = asked + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, asked)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("date", help="YYYY-MM-DD")
    ap.add_argument("questions", nargs="+")
    ap.add_argument("--push", action="store_true", help="git commit & push")
    args = ap.parse_args()

    if len(args.date) != 10 or args.date[4] != "-" or args.date[7] != "-":
        sys.exit("date phải có dạng YYYY-MM-DD")

    path = write_day_file(args.date, args.questions)
    upsert_asked(args.date, args.questions)
    print(f"wrote {path} ({len(args.questions)} questions)")

    if args.push:
        def git(*cmd: str) -> None:
            subprocess.run(["git", *cmd], cwd=ROOT, check=True)

        git("add", os.path.relpath(path, ROOT))
        git(
            "commit",
            "-m",
            f"questions: {args.date} ({len(args.questions)} câu)",
        )
        git("push", "origin", "main")
        print("pushed — GitHub Actions sẽ tự deploy")


if __name__ == "__main__":
    main()
