"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type DayItem = {
  date: string;
  label: string;
  weekday: string;
  monthLabel: string;
  count: number;
  preview: string;
  questions: string[];
};

export default function DayList({ items }: { items: DayItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const t = query.trim().toLowerCase();
    if (!t) return items;
    return items.filter(
      (i) =>
        i.date.includes(t) ||
        i.questions.some((x) => x.toLowerCase().includes(t))
    );
  }, [items, query]);

  const byMonth = useMemo(() => {
    const m = new Map<string, DayItem[]>();
    for (const i of filtered) {
      const arr = m.get(i.monthLabel) ?? [];
      arr.push(i);
      m.set(i.monthLabel, arr);
    }
    return [...m.entries()];
  }, [filtered]);

  return (
    <>
      <input
        className="search"
        placeholder="🔍 Tìm theo từ khoá hoặc ngày (vd: index, redis, 2026-12-01)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {filtered.length === 0 ? (
        <p className="empty">Không tìm thấy câu nào khớp bro 😅</p>
      ) : (
        byMonth.map(([month, list]) => (
          <section key={month}>
            <h2 className="month">{month}</h2>
            <div className="grid">
              {list.map((i) => (
                <Link key={i.date} href={`/${i.date}/`} className="day-card">
                  <div className="date-line">
                    <b>{i.label}</b>
                    <span className="weekday">{i.weekday}</span>
                  </div>
                  <div className="preview">{i.preview}</div>
                  <div className="count">
                    {i.count} câu hỏi →
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}
