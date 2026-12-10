# Interview Questions — mỗi ngày 2 câu backend 🧺

Repo lưu trữ câu hỏi phỏng vấn backend mà team Bét Ành thảo luận mỗi sáng,
render bằng Next.js (static export) và publish qua GitHub Pages.

**🌐 Xem web:** https://doquoctuan.github.io/interview-questions/

## Cấu trúc

```
content/YYYY-MM-DD.md   # 1 file = 1 ngày, mỗi câu là 1 heading "## Câu N"
app/                    # Next.js App Router (static export, dark theme)
lib/content.ts          # đọc content/*.md lúc build
components/DayList.tsx  # danh sách + tìm kiếm client-side
scripts/sync_from_asked.py    # backfill toàn bộ từ asked.json của cron bot
scripts/append_day.py         # thêm 1 ngày mới (dành cho cron job)
.github/workflows/deploy.yml  # build + deploy lên Pages khi push main
```

## Format file theo ngày

```markdown
---
date: "2026-12-09"
---

## Câu 1

Nội dung câu hỏi (hint 1, hint 2)
```

Phần `(…)` cuối câu được site tự tách thành chips gợi ý.

## Thêm câu hỏi cho ngày mới

```bash
python3 scripts/append_day.py 2026-12-10 "Câu hỏi 1 (hint A, hint B)" "Câu hỏi 2"
python3 scripts/append_day.py 2026-12-10 "..." --push   # + commit & push (site tự deploy)
```

Backfill lại toàn bộ từ file `asked.json` của bot:

```bash
python3 scripts/sync_from_asked.py
```

## Dev local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export ra out/
```
