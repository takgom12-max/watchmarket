import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "WatchMarket",
  description: "Luxury Watch Trading Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" translate="no">
      <body className="bg-black text-white">
        <header className="flex items-center justify-between px-10 py-6 border-b border-white/10">
          <Link href="/market" className="text-2xl tracking-[0.3em]">
  WATCHMARKET
</Link>

          <nav className="flex gap-8 text-sm tracking-[0.25em]">
  <Link href="/market">매물</Link>
  <Link href="/price">시세</Link>
  <Link href="/sell">판매하기</Link>
  <Link href="/buy">구매하기</Link>
  <Link href="/community">자유게시판</Link>
  <Link href="/auth-info">정가품정보공유</Link>
  <Link href="/wristshot">시계착샷</Link>
  <Link href="/login">로그인</Link>
</nav>
        </header>

        {children}
      </body>
    </html>
  );
}