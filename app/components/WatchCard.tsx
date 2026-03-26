import Link from "next/link";
import type { WatchItem } from "../types/watch";

type WatchCardProps = {
  item: WatchItem;
  onDelete: () => void;
};

export default function WatchCard({ item, onDelete }: WatchCardProps) {
  const formatPrice = (num: number) => {
  const rounded = Math.round(num / 100000) * 100000;
  return rounded.toLocaleString("ko-KR");
};

const formattedPrice = formatPrice(Number(item.price || 0));

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="flex-1">
          <div className="mb-2 flex items-start justify-between gap-3">
            <div>
              <div className="text-xs tracking-[0.2em] text-white/50">
                {item.brand || "ROLEX"}
              </div>

              <Link href={`/market/${item.id}`} className="inline-block">
                <h2 className="mt-1 text-2xl font-bold hover:text-white/80">
                  {item.title}
                </h2>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/market/${item.id}`}
                className="rounded-lg border border-white/20 px-3 py-2 text-sm text-white hover:bg-white/10"
              >
                상세보기
              </Link>

              <Link
                href={`/sell?id=${item.id}`}
                className="rounded-lg border border-blue-400/40 px-3 py-2 text-sm text-blue-300 hover:bg-blue-500/10"
              >
                수정
              </Link>

              <button
                type="button"
                onClick={onDelete}
                className="rounded-lg border border-red-400/40 px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"
              >
                삭제
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 text-sm text-white/80 md:grid-cols-2">
            <div>
              <span className="text-white/50">모델명</span> : {item.modelName || "-"}
            </div>
            <div>
              <span className="text-white/50">다이얼 색상</span> : {item.dialColor || "-"}
            </div>

            {item.bezel && (
              <div>
                <span className="text-white/50">베젤</span> : {item.bezel}
              </div>
            )}

            {item.band && (
              <div>
                <span className="text-white/50">밴드</span> : {item.band}
              </div>
            )}

            {item.indexType && (
              <div>
                <span className="text-white/50">인덱스</span> : {item.indexType}
              </div>
            )}

            <div>
              <span className="text-white/50">연식</span> : {item.year || "-"}
            </div>
            <div>
              <span className="text-white/50">구성품</span> : {item.contents || "-"}
            </div>
            <div>
              <span className="text-white/50">가격</span> : {formattedPrice}원
            </div>
            <div>
              <span className="text-white/50">상태</span> : {item.status || "판매중"}
            </div>
            <div>
              <span className="text-white/50">매물업로드 날짜</span> : {item.uploadedAt || "-"}
            </div>
          </div>

          {item.memo && (
            <div className="mt-4 rounded-lg border border-white/10 bg-black/40 p-4 text-sm text-white/80 whitespace-pre-wrap">
              <div className="mb-2 text-xs tracking-wider text-white/50">
                기타사항
              </div>
              {item.memo}
            </div>
          )}
        </div>

        <div className="w-full md:w-[220px]">
          {item.imageUrl ? (
            <Link href={`/market/${item.id}`} className="block">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-[220px] w-full rounded-xl object-cover"
              />
            </Link>
          ) : (
            <div className="flex h-[220px] w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm text-white/40">
              이미지 없음
            </div>
          )}
        </div>
      </div>
    </div>
  );
}