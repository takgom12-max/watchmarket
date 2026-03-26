"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { WatchItem } from "../../types/watch";

export default function MarketDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [item, setItem] = useState<WatchItem | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = Array.isArray(params.id) ? params.id[0] : params.id;

    if (!id) {
      setLoaded(true);
      return;
    }

    const savedItems = localStorage.getItem("watchItems");

    if (!savedItems) {
      setLoaded(true);
      return;
    }

    try {
      const parsedItems = JSON.parse(savedItems);

      if (!Array.isArray(parsedItems)) {
        setLoaded(true);
        return;
      }

      const foundItem = parsedItems.find(
        (watch: WatchItem) => String(watch.id) === String(id)
      );

      setItem(foundItem || null);
      setLoaded(true);
    } catch {
      setLoaded(true);
    }
  }, [params]);

  // ✅ 삭제 기능
  const handleDelete = () => {
    if (!item) return;

    const confirmDelete = confirm("삭제하시겠습니까?");
    if (!confirmDelete) return;

    const savedItems = localStorage.getItem("watchItems");
    if (!savedItems) return;

    try {
      const parsedItems = JSON.parse(savedItems);

      const filtered = parsedItems.filter(
        (watch: WatchItem) => watch.id !== item.id
      );

      localStorage.setItem("watchItems", JSON.stringify(filtered));

      alert("삭제 완료");
      router.push("/market");
    } catch {}
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
        <div className="mx-auto max-w-5xl text-white/60">불러오는 중...</div>
      </main>
    );
  }

  if (!item) {
    return (
      <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-white/60">게시물을 찾을 수 없습니다.</div>

          <Link
            href="/market"
            className="inline-flex rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
          >
            MARKET으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  const formattedPrice = Number(item.price || 0).toLocaleString();

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex gap-3">
          <Link
            href="/market"
            className="inline-flex rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
          >
            ← MARKET으로 돌아가기
          </Link>

          <Link
  href={`/sell?id=${item.id}`}
  className="rounded-lg border border-blue-500/40 px-4 py-2 text-sm text-blue-400 hover:bg-blue-500/10"
>
  수정
</Link>

          {/* 삭제 버튼 */}
          <button
            onClick={handleDelete}
            className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
          >
            삭제
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="text-xs tracking-[0.2em] text-white/50">
                {item.brand || "ROLEX"}
              </div>

              <h1 className="mt-2 text-3xl font-bold">{item.title}</h1>

              <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/80 md:grid-cols-2">
                <div>
                  <span className="text-white/50">모델명</span> :{" "}
                  {item.modelName || "-"}
                </div>
                <div>
                  <span className="text-white/50">다이얼 색상</span> :{" "}
                  {item.dialColor || "-"}
                </div>
                <div>
                  <span className="text-white/50">베젤</span> : {item.bezel || "-"}
                </div>
                <div>
                  <span className="text-white/50">밴드</span> : {item.band || "-"}
                </div>
                <div>
                  <span className="text-white/50">인덱스</span> :{" "}
                  {item.indexType || "-"}
                </div>
                <div>
                  <span className="text-white/50">연식</span> : {item.year || "-"}
                </div>
                <div>
                  <span className="text-white/50">구성품</span> :{" "}
                  {item.contents || "-"}
                </div>
                <div>
                  <span className="text-white/50">가격</span> : {formattedPrice}원
                </div>
              </div>

              {item.memo && (
                <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4">
                  <div className="mb-2 text-xs tracking-[0.18em] text-white/50">
                    기타사항
                  </div>
                  <div className="whitespace-pre-wrap text-sm text-white/85">
                    {item.memo}
                  </div>
                </div>
              )}
            </div>

            <div>
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-auto w-full rounded-2xl border border-white/10 object-cover"
                />
              ) : (
                <div className="flex min-h-[360px] w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-white/40">
                  이미지 없음
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}