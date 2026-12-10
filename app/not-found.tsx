import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Link href="/" className="back">
        ← Về trang chủ
      </Link>
      <p className="empty">404 — không tìm thấy trang này bro 😅</p>
    </>
  );
}
