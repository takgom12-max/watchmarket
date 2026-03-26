"use client";

import { useEffect, useMemo, useState } from "react";

type WatchItem = {
  id: number;
  brand: string;
  title: string;
  modelName: string;
  modelLine: string;
  dialColor: string;
  bezel: string;
  band: string;
  indexType: string;
  year: string;
  contents: string;
  price: string;
  uploadedAt: string;
  status?: string;
  memo?: string;
  imageUrl?: string;
};

export default function PricePage() {
  const [items, setItems] = useState<WatchItem[]>([]);
  const [marketItems, setMarketItems] = useState<WatchItem[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("midDesc");
  const [contentFilter, setContentFilter] = useState("전체");
  const [brandFilter, setBrandFilter] = useState("전체");
  const [modelLineFilter, setModelLineFilter] = useState("전체");

  const rolexModelLineOptions = [
    "전체",
    "데이저스트",
    "서브마리너",
    "GMT마스터",
    "데이데이트",
    "데이토나",
    "익스플로러1",
    "익스플로러2",
    "스카이드웰러",
    "요트마스터",
    "씨드웰러",
    "에어킹",
    "밀가우스",
    "기타",
  ];

  const audemarsPiguetModelLineOptions = [
    "전체",
    "로얄오크",
    "로얄오크 오프쇼어",
    "코드 11.59",
    "밀레너리",
    "기타",
  ];

  const patekPhilippeModelLineOptions = [
    "전체",
    "노틸러스 (Nautilus)",
    "아쿠아넛 (Aquanaut)",
    "칼라트라바 (Calatrava)",
    "컴플리케이션 (Complications)",
    "그랜드 컴플리케이션 (Grand Complications)",
    "기타",
  ];

  const cartierModelLineOptions = [
    "전체",
    "산토스",
    "탱크",
    "발롱블루",
    "파샤",
    "팬더",
    "산토스 뒤몽",
    "기타",
  ];

  const omegaModelLineOptions = [
    "전체",
    "씨마스터 다이버",
    "씨마스터 아쿠아테라",
    "씨마스터 플래닛오션",
    "스피드마스터",
    "컨스텔레이션",
    "드빌",
    "기타",
  ];

  const iwcModelLineOptions = [
    "전체",
    "빅파일럿",
    "파일럿 워치",
    "포르투기저",
    "인제니어",
    "포트피노",
    "아쿠아타이머",
    "기타",
  ];

  const breitlingModelLineOptions = [
  "전체",
  "내비타이머",
  "크로노맷",
  "슈퍼오션",
  "어벤져",
  "프리미에르",
  "엔듀런스 프로",
  "기타",
];

const vacheronModelLineOptions = [
  "전체",
  "오버시즈",
  "패트리모니",
  "트래디셔널",
  "피프티식스",
  "히스토릭",
  "기타",
];

const hublotModelLineOptions = [
  "전체",
  "빅뱅",
  "클래식 퓨전",
  "스피릿 오브 빅뱅",
  "MP",
  "킹 파워",
  "기타",
];

const tagHeuerModelLineOptions = [
  "전체",
  "카레라",
  "모나코",
  "아쿠아레이서",
  "포뮬러1",
  "링크",
  "기타",
];

const aLangeSohneModelLineOptions = [
  "전체",
  "랑에1",
  "1815",
  "작소니아",
  "오디세우스",
  "리틀 랑에1",
  "기타",
];

const breguetModelLineOptions = [
  "전체",
  "클래식",
  "마린",
  "트래디션",
  "헤리티지",
  "타입XX",
  "레인 드 네이플",
  "기타",
];

const blancpainModelLineOptions = [
  "전체",
  "피프티 패덤즈",
  "빌레레",
  "에어커맨드",
  "레이디버드",
  "기타",
];

const tudorModelLineOptions = [
  "전체",
  "블랙베이",
  "펠라고스",
  "로열",
  "1926",
  "레인저",
  "기타",
];

const grandSeikoModelLineOptions = [
  "전체",
  "헤리티지",
  "에볼루션9",
  "스포츠",
  "엘레강스",
  "마스터피스",
  "기타",
];

const seikoModelLineOptions = [
  "전체",
  "프로스펙스",
  "프레사지",
  "아스트론",
  "킹세이코",
  "5 스포츠",
  "기타",
];

const orisModelLineOptions = [
  "전체",
  "아퀴스",
  "빅크라운",
  "다이버스 식스티파이브",
  "프로파일럿",
  "아뜰리에",
  "기타",
];

const longinesModelLineOptions = [
  "전체",
  "마스터 컬렉션",
  "하이드로콘퀘스트",
  "스피릿",
  "돌체비타",
  "레전드 다이버",
  "기타",
];

const casioModelLineOptions = [
  "전체",
  "지샥",
  "오셔너스",
  "에디피스",
  "프로트렉",
  "빈티지",
  "기타",
];

const etcModelLineOptions = [
  "전체",
  "기타",
];

  const modelLineOptions = useMemo(() => {
    if (brandFilter === "ROLEX") return rolexModelLineOptions;
    if (brandFilter === "AUDEMARS PIGUET") return audemarsPiguetModelLineOptions;
    if (brandFilter === "PATEK PHILIPPE") return patekPhilippeModelLineOptions;
    if (brandFilter === "CARTIER") return cartierModelLineOptions;
    if (brandFilter === "OMEGA") return omegaModelLineOptions;
    if (brandFilter === "IWC") return iwcModelLineOptions;
if (brandFilter === "BREITLING") return breitlingModelLineOptions;
        if (brandFilter === "VACHERON CONSTANTIN") return vacheronModelLineOptions;
        if (brandFilter === "HUBLOT") return hublotModelLineOptions;
    if (brandFilter === "TAG HEUER") return tagHeuerModelLineOptions;
    if (brandFilter === "A. LANGE & SOHNE") return aLangeSohneModelLineOptions;
    if (brandFilter === "BREGUET") return breguetModelLineOptions;
    if (brandFilter === "BLANCPAIN") return blancpainModelLineOptions;
    if (brandFilter === "TUDOR") return tudorModelLineOptions;
    if (brandFilter === "GRAND SEIKO") return grandSeikoModelLineOptions;
    if (brandFilter === "SEIKO") return seikoModelLineOptions;
    if (brandFilter === "ORIS") return orisModelLineOptions;
    if (brandFilter === "LONGINES") return longinesModelLineOptions;
    if (brandFilter === "CASIO") return casioModelLineOptions;
if (brandFilter === "기타브랜드") return etcModelLineOptions;
return ["전체"];
    return ["전체"];

  }, [brandFilter]);

  useEffect(() => {
    const data = localStorage.getItem("watchHistory");
    if (data) {
      setItems(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    const data = localStorage.getItem("watchItems");
    if (data) {
      setMarketItems(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    setModelLineFilter("전체");
  }, [brandFilter]);

  const handleDeleteHistory = (targetId: number) => {
    const ok = window.confirm("이 기록을 삭제할까요?");
    if (!ok) return;

    const data = localStorage.getItem("watchHistory");
    if (!data) return;

    const parsed: WatchItem[] = JSON.parse(data);
    const updated = parsed.filter((item) => item.id !== targetId);

    localStorage.setItem("watchHistory", JSON.stringify(updated));
    setItems(updated);
  };

  const grouped = items.reduce((acc: Record<string, WatchItem[]>, item) => {
    if (brandFilter !== "전체" && item.brand !== brandFilter) return acc;
    if (modelLineFilter !== "전체" && item.modelLine !== modelLineFilter) return acc;

    const key = [
      item.brand,
      item.modelLine,
      item.dialColor,
      item.bezel,
      item.band,
      item.indexType,
      item.year,
    ].join("|");

    if (!acc[key]) acc[key] = [];
    acc[key].push(item);

    return acc;
  }, {});

  const filteredEntries = Object.entries(grouped)
    .filter(([key, groupItems]) => {
      const keyword = search.toLowerCase().trim();

      if (keyword === "") return true;

      const matchKey = key.toLowerCase().includes(keyword);

      const matchItems = groupItems.some((i: WatchItem) =>
        (i.modelName || "").toLowerCase().includes(keyword) ||
        (i.modelLine || "").toLowerCase().includes(keyword) ||
        (i.title || "").toLowerCase().includes(keyword)
      );

      return matchKey || matchItems;
    })
    .map(([key, groupItems]) => {
      let filteredItems = groupItems;

      if (contentFilter !== "전체") {
        filteredItems = groupItems.filter(
          (i: WatchItem) => i.contents === contentFilter
        );
      }

      if (filteredItems.length === 0) return null;

      const prices = filteredItems.map((i: WatchItem) =>
        Number(String(i.price).replace(/,/g, ""))
      );

      const sorted = [...prices].sort((a: number, b: number) => a - b);

      const filtered = sorted.filter((price: number) => {
        return price > sorted[0] * 0.5 && price < sorted[0] * 2;
      });

      const base = filtered.length ? filtered : sorted;

      const min = base[0];
      const max = base[base.length - 1];
      const mid = base[Math.floor(base.length / 2)];

      const contentsSet = new Set(
        filteredItems.map((i: WatchItem) => i.contents)
      );

      const latestUploadedAt = [...filteredItems]
        .map((i: WatchItem) => i.uploadedAt || "")
        .sort()
        .reverse()[0];

      return {
        key,
        prices: base,
        min,
        max,
        mid,
        contentsSet,
        filteredItems,
        latestUploadedAt,
      };
    })
    .filter(Boolean)
    .sort((a: any, b: any) => {
      if (sort === "midDesc") return b.mid - a.mid;
      if (sort === "midAsc") return a.mid - b.mid;
      return 0;
    });

  return (
    <div className="p-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">PRICE</h1>

        <button
          onClick={() => setIsAdmin(!isAdmin)}
          className={`px-4 py-2 rounded border ${
            isAdmin
              ? "border-red-500 bg-red-500 text-white"
              : "border-white/20 text-white"
          }`}
        >
          {isAdmin ? "관리자 ON" : "관리자 OFF"}
        </button>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        {[
  "전체",
  "ROLEX",
  "AUDEMARS PIGUET",
  "PATEK PHILIPPE",
  "CARTIER",
  "OMEGA",
  "IWC",
  "BREITLING",
  "VACHERON CONSTANTIN",
  "HUBLOT",
  "TAG HEUER",
  "A. LANGE & SOHNE",
  "BREGUET",
  "BLANCPAIN",
  "TUDOR",
  "GRAND SEIKO",
  "SEIKO",
  "ORIS",
  "LONGINES",
"CASIO",
"기타브랜드",
].map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`px-3 py-2 border rounded ${
              brandFilter === b ? "border-white" : "border-white/20"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <select
          value={modelLineFilter}
          onChange={(e) => setModelLineFilter(e.target.value)}
          className="w-full p-3 rounded bg-black border border-white/10"
        >
          {modelLineOptions.map((model, index) => (
            <option key={`${model}-${index}`} value={model}>
              {model}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        placeholder={
          brandFilter === "AUDEMARS PIGUET"
            ? "예: 15500, 로얄오크, 제목"
            : brandFilter === "PATEK PHILIPPE"
            ? "예: 5711, 노틸러스, 제목"
            : brandFilter === "CARTIER"
            ? "예: WSSA0030, 발롱블루, 제목"
            : brandFilter === "OMEGA"
            ? "예: 220.10.41.21.03.001, 아쿠아테라, 제목"
            : brandFilter === "IWC"
? "예: IW329303, 빅파일럿, 제목"
: brandFilter === "BREITLING"
? "예: AB0134101B1A1, 내비타이머, 제목"
: brandFilter === "VACHERON CONSTANTIN"
? "예: 4500V, 오버시즈, 제목"
: brandFilter === "HUBLOT"
? "예: 301.SX.130.RX, 빅뱅, 제목"
: brandFilter === "TAG HEUER"
? "예: CBN2010, 카레라, 제목"
: brandFilter === "A. LANGE & SOHNE"
? "예: 101.032, 랑에1, 제목"
: brandFilter === "BREGUET"
? "예: 5177BB, 클래식, 제목"
: brandFilter === "BLANCPAIN"
? "예: 5015-1130, 피프티 패덤즈, 제목"
: brandFilter === "TUDOR"
? "예: M79030N, 블랙베이, 제목"
: brandFilter === "GRAND SEIKO"
? "예: SBGA211, 헤리티지, 제목"
: brandFilter === "SEIKO"
? "예: SPB143, 프로스펙스, 제목"
: brandFilter === "ORIS"
? "예: 01 733 7730 4135, 아퀴스, 제목"
: brandFilter === "LONGINES"
? "예: L2.793.4.78.3, 마스터 컬렉션, 제목"
: brandFilter === "CASIO"
? "예: GW-M5610, 지샥, 제목"
: brandFilter === "기타브랜드"
? "예: 브랜드명 자유입력, 모델명 자유입력"
: "예: 116233, 데이저스트, 제목"
        }
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full p-3 rounded bg-black border border-white/10"
      />

      <div className="flex gap-3 mb-6 flex-wrap">
        {["전체", "풀구성", "시계단품", "구성품부족"].map((c) => (
          <button
            key={c}
            onClick={() => setContentFilter(c)}
            className={`px-3 py-2 border rounded ${
              contentFilter === c ? "border-white" : "border-white/20"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex gap-3 mb-8">
        <button onClick={() => setSort("midDesc")}>높은순</button>
        <button onClick={() => setSort("midAsc")}>낮은순</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredEntries.map((item: any) => {
          const parts = item.key.split("|");

          const format = (num: number) => {
            const rounded = Math.round(num / 100000) * 100000;
            return rounded.toLocaleString("ko-KR");
          };

          const historyItem = item.filteredItems?.[0];

          const matched = marketItems.find(
            (m) =>
              m.modelName === historyItem?.modelName &&
              m.modelLine === historyItem?.modelLine &&
              m.brand === historyItem?.brand
          );

          return (
            <div
              key={item.key}
              className="border border-white/10 rounded-xl p-5 flex justify-between items-center"
            >
              <div className="flex-1">
                <div className="text-xs tracking-[0.2em] text-white/50 mb-1">
                  {parts[0]}
                </div>

                <div className="text-lg font-bold">{parts[1]}</div>

                <div className="text-xs text-white/50 mb-3">
                  {parts[2]} · {parts[3] || "-"} · {parts[4] || "-"} · {parts[5] || "-"} ·{" "}
                  {item.contentsSet.size === 1 ? [...item.contentsSet][0] : "혼합"} · {parts[6]}년
                </div>

                <div className="text-2xl font-bold mb-2">{format(item.mid)}</div>

                <div className="text-sm text-white/60">
                  최저 {format(item.min)} / 최고 {format(item.max)}
                </div>

                <div className="text-xs text-white/40 mt-2">
                  {item.prices.length}건
                </div>

                <div className="text-xs text-white/40 mt-1">
                  매물업로드 날짜 : {item.latestUploadedAt || "-"}
                </div>

                {isAdmin && (
                  <div className="mt-3 space-y-1">
                    {item.filteredItems.map((historyItem: WatchItem) => (
                      <button
                        key={historyItem.id}
                        onClick={() => handleDeleteHistory(historyItem.id)}
                        className="px-2 py-1 text-xs bg-red-500 rounded"
                      >
                        삭제 {historyItem.price}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {matched?.imageUrl && (
                <img
                  src={matched.imageUrl}
                  className="w-32 h-32 object-cover rounded ml-4"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}