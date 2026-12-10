import DayList from "@/components/DayList";
import { getDays } from "@/lib/content";

const DATE_FMT = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
  day: "numeric",
  month: "numeric",
  year: "numeric",
});
const MONTH_FMT = new Intl.DateTimeFormat("vi-VN", {
  month: "long",
  year: "numeric",
});
const WEEKDAY_FMT = new Intl.DateTimeFormat("vi-VN", { weekday: "short" });

export default function Home() {
  const days = getDays();
  const totalQuestions = days.reduce((s, d) => s + d.questions.length, 0);

  const items = days.map((d) => {
    const date = new Date(d.date + "T00:00:00");
    return {
      date: d.date,
      label: DATE_FMT.format(date),
      weekday: WEEKDAY_FMT.format(date),
      monthLabel: MONTH_FMT.format(date),
      count: d.questions.length,
      preview: d.questions[0]?.text ?? "",
      questions: [
        ...d.questions.map((q) => q.text),
        ...d.questions.flatMap((q) => q.hints),
      ],
    };
  });

  return (
    <>
      <section className="hero">
        <h1>
          Câu hỏi phỏng vấn <span className="gradient-text">mỗi ngày</span>
        </h1>
        <p>
          Mỗi sáng 2 câu backend cho team tranh luận — system design, database,
          concurrency, caching, security, sự cố production... Chỉ đăng đề,
          không spoiler đáp án.
        </p>
        <div className="stats">
          <span className="stat">
            📅 <b>{days.length}</b> ngày
          </span>
          <span className="stat">
            ❓ <b>{totalQuestions}</b> câu hỏi
          </span>
        </div>
      </section>
      <DayList items={items} />
    </>
  );
}
