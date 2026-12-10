import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Câu hỏi phỏng vấn mỗi ngày",
    template: "%s — Câu hỏi PV mỗi ngày",
  },
  description:
    "Mỗi sáng 2 câu hỏi phỏng vấn backend cho team — hệ thống, database, concurrency, caching, security... Chỉ đăng đề, không spoiler đáp án.",
};

export const viewport: Viewport = {
  themeColor: "#09090f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <span className="brand-mark">🧺</span>
            <span className="brand-text">
              Bét Ành <em>· interview daily</em>
            </span>
          </Link>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>
            Chỉ đăng đề, không spoiler đáp án — cả team tự chiến đấu trong
            thread 😤
          </p>
          <p className="muted">
            Markdown được render bằng Next.js · deploy trên GitHub Pages
          </p>
        </footer>
      </body>
    </html>
  );
}
