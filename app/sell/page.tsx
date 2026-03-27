"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { WatchItem } from "../types/watch";

export default function SellPage() {
    return (
      <>
      Sell Page Test
      </>
    )
}
//   const router = useRouter();
//   const [editId, setEditId] = useState<string | null>(null);

//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     setEditId(params.get("id"));
//   }, []);

//   const yearOptions = Array.from(
//     { length: new Date().getFullYear() - 1950 + 1 },
//     (_, i) => String(new Date().getFullYear() - i)
//   );

//   const rolexModelLineOptions = [
//     "데이저스트",
//     "서브마리너",
//     "GMT마스터",
//     "데이데이트",
//     "데이토나",
//     "익스플로러1",
//     "익스플로러2",
//     "스카이드웰러",
//     "요트마스터",
//     "씨드웰러",
//     "에어킹",
//     "밀가우스",
//     "기타",
//   ];

//   const audemarsPiguetModelLineOptions = [
//     "로얄오크",
//     "로얄오크 오프쇼어",
//     "코드 11.59",
//     "밀레너리",
//     "기타",
//   ];

//   const patekPhilippeModelLineOptions = [
//     "노틸러스 (Nautilus)",
//     "아쿠아넛 (Aquanaut)",
//     "칼라트라바 (Calatrava)",
//     "컴플리케이션 (Complications)",
//     "그랜드 컴플리케이션 (Grand Complications)",
//     "기타",
//   ];

//   const cartierModelLineOptions = [
//     "산토스",
//     "탱크",
//     "발롱블루",
//     "파샤",
//     "팬더",
//     "산토스 뒤몽",
//     "기타",
//   ];

//   const omegaModelLineOptions = [
//     "씨마스터 다이버",
//     "씨마스터 아쿠아테라",
//     "씨마스터 플래닛오션",
//     "스피드마스터",
//     "컨스텔레이션",
//     "드빌",
//     "기타",
//   ];

//   const iwcModelLineOptions = [
//     "빅파일럿",
//     "파일럿 워치",
//     "포르투기저",
//     "인제니어",
//     "포트피노",
//     "아쿠아타이머",
//     "기타",
//   ];

//   const breitlingModelLineOptions = [
//     "내비타이머",
//     "크로노맷",
//     "슈퍼오션",
//     "어벤져",
//     "프리미에르",
//     "엔듀런스 프로",
//     "기타",
//   ];

//   const vacheronModelLineOptions = [
//     "오버시즈",
//     "패트리모니",
//     "트래디셔널",
//     "피프티식스",
//     "히스토릭",
//     "기타",
//   ];

//   const hublotModelLineOptions = [
//     "빅뱅",
//     "클래식 퓨전",
//     "스피릿 오브 빅뱅",
//     "MP",
//     "킹 파워",
//     "기타",
//   ];

//   const tagHeuerModelLineOptions = [
//     "카레라",
//     "모나코",
//     "아쿠아레이서",
//     "포뮬러1",
//     "링크",
//     "기타",
//   ];

//   const aLangeSohneModelLineOptions = [
//     "랑에1",
//     "1815",
//     "작소니아",
//     "오디세우스",
//     "리틀 랑에1",
//     "기타",
//   ];

//   const breguetModelLineOptions = [
//     "클래식",
//     "마린",
//     "트래디션",
//     "헤리티지",
//     "타입XX",
//     "레인 드 네이플",
//     "기타",
//   ];

//   const blancpainModelLineOptions = [
//     "피프티 패덤즈",
//     "빌레레",
//     "에어커맨드",
//     "레이디버드",
//     "기타",
//   ];

//   const tudorModelLineOptions = [
//     "블랙베이",
//     "펠라고스",
//     "로열",
//     "1926",
//     "레인저",
//     "기타",
//   ];

//   const grandSeikoModelLineOptions = [
//     "헤리티지",
//     "에볼루션9",
//     "스포츠",
//     "엘레강스",
//     "마스터피스",
//     "기타",
//   ];

//   const seikoModelLineOptions = [
//     "프로스펙스",
//     "프레사지",
//     "아스트론",
//     "킹세이코",
//     "5 스포츠",
//     "기타",
//   ];

//   const orisModelLineOptions = [
//     "아퀴스",
//     "빅크라운",
//     "다이버스 식스티파이브",
//     "프로파일럿",
//     "아뜰리에",
//     "기타",
//   ];

//   const longinesModelLineOptions = [
//     "마스터 컬렉션",
//     "하이드로콘퀘스트",
//     "스피릿",
//     "돌체비타",
//     "레전드 다이버",
//     "기타",
//   ];

//   const casioModelLineOptions = [
//     "지샥",
//     "오셔너스",
//     "에디피스",
//     "프로트렉",
//     "빈티지",
//     "기타",
//   ];

//   const etcModelLineOptions = [
//     "기타",
//   ];

//   const [brand, setBrand] = useState("ROLEX");
//   const [title, setTitle] = useState("");
//   const [modelName, setModelName] = useState("");
//   const [modelLine, setModelLine] = useState("데이저스트");
//   const [dialColor, setDialColor] = useState("블랙 (검판)");
//   const [bezel, setBezel] = useState("플루티드베젤");
//   const [band, setBand] = useState("쥬빌레 (쥬빌리)");
//   const [indexType, setIndexType] = useState("바인덱스");
//   const [year, setYear] = useState(String(new Date().getFullYear()));
//   const [contents, setContents] = useState("풀구성");
//   const [price, setPrice] = useState("");
//   const [status, setStatus] = useState("판매중");
//   const [memo, setMemo] = useState("");
//   const [imageUrl, setImageUrl] = useState("");

//   const isAudemarsPiguet = brand === "AUDEMARS PIGUET";
//   const isPatekPhilippe = brand === "PATEK PHILIPPE";
//   const isCartier = brand === "CARTIER";
//   const isOmega = brand === "OMEGA";
//   const isIwc = brand === "IWC";
//   const isBreitling = brand === "BREITLING";
//   const isVacheron = brand === "VACHERON CONSTANTIN";
//   const isHublot = brand === "HUBLOT";
//   const isTagHeuer = brand === "TAG HEUER";
//   const isALangeSohne = brand === "A. LANGE & SOHNE";
//   const isBreguet = brand === "BREGUET";
//   const isBlancpain = brand === "BLANCPAIN";
//   const isTudor = brand === "TUDOR";
//   const isGrandSeiko = brand === "GRAND SEIKO";
//   const isSeiko = brand === "SEIKO";
//   const isOris = brand === "ORIS";
//   const isLongines = brand === "LONGINES";
//   const isCasio = brand === "CASIO";
//   const isEtc = brand === "기타브랜드";

//   const hideBezelBandIndex =
//     isAudemarsPiguet ||
//     isPatekPhilippe ||
//     isCartier ||
//     isOmega ||
//     isIwc ||
//     isBreitling ||
//     isVacheron ||
//     isHublot ||
//     isTagHeuer ||
//     isALangeSohne ||
//     isBreguet ||
//     isBlancpain ||
//     isTudor ||
//     isGrandSeiko ||
//     isSeiko ||
//     isOris ||
//     isLongines ||
//     isCasio ||
//     isEtc;

//   const modelLineOptions = useMemo(() => {
//     if (brand === "AUDEMARS PIGUET") {
//       return audemarsPiguetModelLineOptions;
//     }

//     if (brand === "PATEK PHILIPPE") {
//       return patekPhilippeModelLineOptions;
//     }

//     if (brand === "CARTIER") {
//       return cartierModelLineOptions;
//     }

//     if (brand === "OMEGA") {
//       return omegaModelLineOptions;
//     }

//     if (brand === "IWC") {
//       return iwcModelLineOptions;
//     }

//     if (brand === "BREITLING") {
//       return breitlingModelLineOptions;
//     }

//     if (brand === "VACHERON CONSTANTIN") {
//       return vacheronModelLineOptions;
//     }

//     if (brand === "HUBLOT") {
//       return hublotModelLineOptions;
//     }

//     if (brand === "TAG HEUER") {
//       return tagHeuerModelLineOptions;
//     }

//     if (brand === "A. LANGE & SOHNE") {
//       return aLangeSohneModelLineOptions;
//     }
//     if (brand === "BREGUET") {
//       return breguetModelLineOptions;
//     }
//     if (brand === "BLANCPAIN") {
//       return blancpainModelLineOptions;
//     }
//     if (brand === "TUDOR") {
//       return tudorModelLineOptions;
//     }
//     if (brand === "GRAND SEIKO") {
//       return grandSeikoModelLineOptions;
//     }
//     if (brand === "SEIKO") {
//       return seikoModelLineOptions;
//     }
//     if (brand === "ORIS") {
//       return orisModelLineOptions;
//     }
//     if (brand === "LONGINES") {
//       return longinesModelLineOptions;
//     }
//     if (brand === "CASIO") {
//       return casioModelLineOptions;
//     }

//     if (brand === "기타브랜드") {
//       return etcModelLineOptions;
//     }

//     return rolexModelLineOptions;
//   }, [brand]);

//   const dialColorOptions = useMemo(() => {
//     if (brand === "AUDEMARS PIGUET") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "그린 (녹판)",
//         "기타",
//       ];
//     }

//     if (brand === "PATEK PHILIPPE") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "실버",
//         "그린 (녹판)",
//         "브라운",
//         "기타",
//       ];
//     }

//     if (brand === "CARTIER") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "샴페인",
//         "브라운",
//         "핑크",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "OMEGA") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "IWC") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "BREITLING") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "VACHERON CONSTANTIN") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "HUBLOT") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "스켈레톤",
//         "기타",
//       ];
//     }

//     if (brand === "TAG HEUER") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "레드",
//         "기타",
//       ];
//     }

//     if (brand === "A. LANGE & SOHNE") {
//       return [
//         "실버",
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "블루 (청판)",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "BREGUET") {
//       return [
//         "실버",
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "블루 (청판)",
//         "샴페인",
//         "기타",
//       ];
//     }

//     if (brand === "BLANCPAIN") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "그린 (녹판)",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "TUDOR") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "실버",
//         "그린 (녹판)",
//         "기타",
//       ];
//     }

//     if (brand === "GRAND SEIKO") {
//       return [
//         "화이트 (흰판)",
//         "블랙 (검판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "핑크",
//         "기타",
//       ];
//     }

//     if (brand === "SEIKO") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "실버",
//         "그린 (녹판)",
//         "오렌지",
//         "기타",
//       ];
//     }

//     if (brand === "ORIS") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "화이트 (흰판)",
//         "그레이",
//         "기타",
//       ];
//     }

//     if (brand === "LONGINES") {
//       return [
//         "블랙 (검판)",
//         "블루 (청판)",
//         "화이트 (흰판)",
//         "실버",
//         "그린 (녹판)",
//         "브라운",
//         "기타",
//       ];
//     }

//     if (brand === "CASIO") {
//       return [
//         "블랙 (검판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "화이트 (흰판)",
//         "레드",
//         "기타",
//       ];
//     }

//     if (brand === "기타브랜드") {
//       return [
//         "블랙 (검판)",
//         "화이트 (흰판)",
//         "실버",
//         "블루 (청판)",
//         "그린 (녹판)",
//         "브라운",
//         "그레이",
//         "기타",
//       ];
//     }

//     return [
//       "블랙 (검판)",
//       "화이트 (흰판)",
//       "샴페인",
//       "블루 (청판)",
//       "초코",
//       "오베르진",
//       "로즈",
//       "선더스트",
//       "다크로듐",
//       "올리브그린",
//       "브론즈",
//       "아이스블루",
//       "핑크",
//       "슬레이트",
//       "다크그레이",
//       "실버",
//       "컴퓨터판",
//       "자개판",
//       "스프라이트",
//       "다이아몬드 파베",
//       "말라카이트",
//       "메테오라이트",
//       "기타",
//     ];
//   }, [brand]);

//   useEffect(() => {
//     if (!editId) return;

//     const saved = localStorage.getItem("watchItems");
//     if (!saved) return;

//     try {
//       const parsed = JSON.parse(saved);
//       const found = parsed.find((w: WatchItem) => String(w.id) === editId);

//       if (!found) return;

//       setBrand(found.brand || "ROLEX");
//       setTitle(found.title || "");
//       setModelName(found.modelName || "");
//       setModelLine(found.modelLine || "기타");
//       setDialColor(found.dialColor || "블랙 (검판)");
//       setBezel(found.bezel || "플루티드베젤");
//       setBand(found.band || "쥬빌레 (쥬빌리)");
//       setIndexType(found.indexType || "바인덱스");
//       setYear(found.year || String(new Date().getFullYear()));
//       setContents(found.contents || "풀구성");
//       setPrice(found.price || "");
//       setStatus(found.status || "판매중");
//       setMemo(found.memo || "");
//       setImageUrl(found.imageUrl || "");
//     } catch {}
//   }, [editId]);

//   useEffect(() => {
//     if (!modelLineOptions.includes(modelLine)) {
//       setModelLine(modelLineOptions[0]);
//     }
//   }, [brand, modelLineOptions, modelLine]);

//   useEffect(() => {
//     if (!dialColorOptions.includes(dialColor)) {
//       setDialColor(dialColorOptions[0]);
//     }
//   }, [brand, dialColor, dialColorOptions]);

//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImageUrl(reader.result as string);
//     };
//     reader.readAsDataURL(file);
//   };

//   const getTodayString = () => {
//     return new Date().toISOString().slice(0, 10);
//   };

//   const removeImageFromItem = (item: WatchItem): WatchItem => {
//     const { imageUrl: _imageUrl, ...rest } = item;
//     return rest;
//   };

//   const handleSubmit = () => {
//     const savedData = localStorage.getItem("watchItems");
//     const watchItems: WatchItem[] = savedData ? JSON.parse(savedData) : [];

//     const finalBezel = hideBezelBandIndex ? "" : bezel;
//     const finalBand = hideBezelBandIndex ? "" : band;
//     const finalIndexType = hideBezelBandIndex ? "" : indexType;

//     if (editId) {
//       const updated = watchItems.map((w: WatchItem) => {
//         if (String(w.id) === editId) {
//           return {
//             ...w,
//             brand,
//             title,
//             modelName,
//             modelLine,
//             dialColor,
//             bezel: finalBezel,
//             band: finalBand,
//             indexType: finalIndexType,
//             year,
//             contents,
//             price,
//             status,
//             memo,
//             imageUrl,
//           };
//         }
//         return w;
//       });

//       localStorage.setItem("watchItems", JSON.stringify(updated));

//       const historyData = localStorage.getItem("watchHistory");
//       const historyItems: WatchItem[] = historyData ? JSON.parse(historyData) : [];

//       const updatedItem = updated.find((w) => String(w.id) === editId);

//       if (updatedItem) {
//         const historyItemWithoutImage = removeImageFromItem(updatedItem);

//         const updatedHistoryItems = historyItems.map((item: WatchItem) =>
//           item.id === updatedItem.id ? historyItemWithoutImage : item
//         );

//         localStorage.setItem("watchHistory", JSON.stringify(updatedHistoryItems));
//       }

//       router.push(`/market/${editId}`);
//     } else {
//       const watchData: WatchItem = {
//         id: Date.now(),
//         brand,
//         title,
//         modelName,
//         modelLine,
//         dialColor,
//         bezel: finalBezel,
//         band: finalBand,
//         indexType: finalIndexType,
//         year,
//         contents,
//         price,
//         uploadedAt: getTodayString(),
//         status,
//         memo,
//         imageUrl,
//       };

//       watchItems.push(watchData);
//       localStorage.setItem("watchItems", JSON.stringify(watchItems));

//       const historyData = localStorage.getItem("watchHistory");
//       const historyItems: WatchItem[] = historyData ? JSON.parse(historyData) : [];

//       const historyItemWithoutImage = removeImageFromItem(watchData);
//       historyItems.push(historyItemWithoutImage);

//       localStorage.setItem("watchHistory", JSON.stringify(historyItems));
//       router.push("/market");
//     }
//   };

//   return (
//     <main
//       className="min-h-screen p-8 max-w-3xl mx-auto notranslate"
//       translate="no"
//     >
//       <h1 className="text-3xl font-bold mb-8 notranslate" translate="no">
//         {editId ? "EDIT WATCH" : "SELL WATCH"}
//       </h1>

//       <div className="space-y-6 notranslate" translate="no">
//         <div>
//           <label className="block mb-2 font-semibold">브랜드</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={brand}
//             onChange={(e) => setBrand(e.target.value)}
//           >
//             <option value="ROLEX">ROLEX</option>
//             <option value="AUDEMARS PIGUET">AUDEMARS PIGUET</option>
//             <option value="PATEK PHILIPPE">PATEK PHILIPPE</option>
//             <option value="CARTIER">CARTIER</option>
//             <option value="OMEGA">OMEGA</option>
//             <option value="IWC">IWC</option>
//             <option value="BREITLING">BREITLING</option>
//             <option value="VACHERON CONSTANTIN">VACHERON CONSTANTIN</option>
//             <option value="HUBLOT">HUBLOT</option>
//             <option value="TAG HEUER">TAG HEUER</option>
//             <option value="A. LANGE & SOHNE">A. LANGE & SOHNE</option>
//             <option value="BREGUET">BREGUET</option>
//             <option value="BLANCPAIN">BLANCPAIN</option>
//             <option value="TUDOR">TUDOR</option>
//             <option value="GRAND SEIKO">GRAND SEIKO</option>
//             <option value="SEIKO">SEIKO</option>
//             <option value="ORIS">ORIS</option>
//             <option value="LONGINES">LONGINES</option>
//             <option value="CASIO">CASIO</option>
//             <option value="기타브랜드">기타브랜드</option>
//           </select>
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">제목</label>
//           <input
//             type="text"
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">모델명</label>
//           <input
//             type="text"
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={modelName}
//             onChange={(e) => setModelName(e.target.value)}
//             placeholder={
//               brand === "AUDEMARS PIGUET"
//                 ? "예: 15500"
//                 : brand === "PATEK PHILIPPE"
//                 ? "예: 5711, 노틸러스"
//                 : brand === "CARTIER"
//                 ? "예: WSSA0030, 발롱블루"
//                 : brand === "OMEGA"
//                 ? "예: 220.10.41.21.03.001, 아쿠아테라, 문워치"
//                 : brand === "IWC"
//                 ? "예: IW329303, 빅파일럿, 포르투기저"
//                 : brand === "BREITLING"
//                 ? "예: AB0134101B1A1, 내비타이머, 크로노맷"
//                 : brand === "VACHERON CONSTANTIN"
//                 ? "예: 4500V, 오버시즈, 패트리모니"
//                 : brand === "HUBLOT"
//                 ? "예: 301.SX.130.RX, 빅뱅, 클래식 퓨전"
//                 : brand === "TAG HEUER"
//                 ? "예: CBN2010, 카레라, 모나코"
//                 : brand === "A. LANGE & SOHNE"
//                 ? "예: 101.032, 랑에1, 작소니아"
//                 : brand === "BREGUET"
//                 ? "예: 5177BB, 클래식, 마린"
//                 : brand === "BLANCPAIN"
//                 ? "예: 5015-1130, 피프티 패덤즈, 빌레레"
//                 : brand === "TUDOR"
//                 ? "예: M79030N, 블랙베이, 펠라고스"
//                 : brand === "GRAND SEIKO"
//                 ? "예: SBGA211, 헤리티지, 스노우플레이크"
//                 : brand === "SEIKO"
//                 ? "예: SPB143, 프로스펙스, 프레사지"
//                 : brand === "ORIS"
//                 ? "예: 01 733 7730 4135, 아퀴스, 빅크라운"
//                 : brand === "LONGINES"
//                 ? "예: L2.793.4.78.3, 마스터 컬렉션, 스피릿"
//                 : brand === "CASIO"
//                 ? "예: GW-M5610, 지샥, 오셔너스"
//                 : brand === "기타브랜드"
//                 ? "예: 브랜드명 자유입력, 모델명 자유입력"
//                 : "예: 116233"
//             }
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">모델라인</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={modelLine}
//             onChange={(e) => setModelLine(e.target.value)}
//           >
//             {modelLineOptions.map((option) => (
//               <option key={option} value={option}>
//                 {option}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">다이얼 색상</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={dialColor}
//             onChange={(e) => setDialColor(e.target.value)}
//           >
//             {dialColorOptions.map((option) => (
//               <option key={option} value={option}>
//                 {option}
//               </option>
//             ))}
//           </select>
//         </div>

//         {!hideBezelBandIndex && (
//           <div>
//             <label className="block mb-2 font-semibold">베젤</label>
//             <select
//               className="w-full border rounded-lg p-3 bg-white text-black"
//               value={bezel}
//               onChange={(e) => setBezel(e.target.value)}
//             >
//               <option>플루티드베젤</option>
//               <option>돔베젤 (스무스)</option>
//               <option>다이아베젤</option>
//               <option>기타</option>
//             </select>
//           </div>
//         )}

//         {!hideBezelBandIndex && (
//           <div>
//             <label className="block mb-2 font-semibold">밴드</label>
//             <select
//               className="w-full border rounded-lg p-3 bg-white text-black"
//               value={band}
//               onChange={(e) => setBand(e.target.value)}
//             >
//               <option>쥬빌레 (쥬빌리)</option>
//               <option>오이스터</option>
//               <option>오이스터플렉스(러버)</option>
//               <option>기타</option>
//             </select>
//           </div>
//         )}

//         {!hideBezelBandIndex && (
//           <div>
//             <label className="block mb-2 font-semibold">인덱스</label>
//             <select
//               className="w-full border rounded-lg p-3 bg-white text-black"
//               value={indexType}
//               onChange={(e) => setIndexType(e.target.value)}
//             >
//               <option>바인덱스</option>
//               <option>10point</option>
//               <option>로마</option>
//               <option>로마69DIA</option>
//               <option>아라비안</option>
//               <option>도트</option>
//               <option>기타</option>
//             </select>
//           </div>
//         )}

//         <div>
//           <label className="block mb-2 font-semibold">연식</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={year}
//             onChange={(e) => setYear(e.target.value)}
//           >
//             {yearOptions.map((item) => (
//               <option key={item} value={item}>
//                 {item}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">구성품</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={contents}
//             onChange={(e) => setContents(e.target.value)}
//           >
//             <option value="풀구성">풀구성</option>
//             <option value="시계단품">시계단품</option>
//             <option value="구성품부족">구성품부족</option>
//           </select>
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">가격</label>
//           <input
//             type="number"
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">판매상태</label>
//           <select
//             className="w-full border rounded-lg p-3 bg-white text-black"
//             value={status}
//             onChange={(e) => setStatus(e.target.value)}
//           >
//             <option>판매중</option>
//             <option>예약중</option>
//             <option>판매완료</option>
//           </select>
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">기타사항 / 메모</label>
//           <textarea
//             className="w-full border rounded-lg p-3 bg-white text-black min-h-[140px]"
//             value={memo}
//             onChange={(e) => setMemo(e.target.value)}
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-semibold">사진</label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageChange}
//             className="w-full border rounded-lg p-3 bg-white text-black file:text-black"
//           />
//         </div>

//         <button
//           type="button"
//           onClick={handleSubmit}
//           className="w-full bg-black text-white py-3 rounded-lg font-semibold cursor-pointer"
//         >
//           {editId ? "수정 완료" : "등록하기"}
//         </button>
//       </div>
//     </main>
//   );
// }
