import Link from "next/link";
import { getDay, getDays } from "@/lib/content";

const DATE_FMT = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function generateStaticParams() {
  return getDays().map((d) => ({ date: d.date }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  return { title: `Câu hỏi PV ${date}` };
}

export default async function DayPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const day = getDay(date);

  if (!day) {
    return (
      <>
        <Link href="/" className="back">
          ← Về trang chủ
        </Link>
        <p className="empty">Không có câu hỏi nào cho ngày này bro 😅</p>
      </>
    );
  }

  const d = new Date(day.date + "T00:00:00");

  return (
    <>
      <Link href="/" className="back">
        ← Về danh sách
      </Link>
      <div className="day-head">
        <h1 className="gradient-text">{DATE_FMT.format(d)}</h1>
        <p className="weekday">
          {day.questions.length} câu hỏi · thảo luận trong thread, đừng spoiler
          đáp án 😤
        </p>
      </div>
      {day.questions.map((q) => (
        <article key={q.n} className="q-card">
          <div className="q-head">
            <span className="q-num">{q.n}</span>
            <span className="q-label">Câu hỏi {q.n}</span>
          </div>
          <p className="q-text">{q.text}</p>
          {q.hints.length > 0 && (
            <div className="chips">
              <span className="chips-label">Gợi ý hướng bàn luận</span>
              {q.hints.map((h) => (
                <span key={h} className="chip">
                  {h}
                </span>
              ))}
            </div>
          )}
        </article>
      ))}
    </>
  );
}
