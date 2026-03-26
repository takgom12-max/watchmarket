"use client";

import { useEffect, useMemo, useState } from "react";
import WatchCard from "../components/WatchCard";
import type { WatchItem } from "../types/watch";

export default function MarketPage() {
  const [watchItems, setWatchItems] = useState<WatchItem[]>([]);
  const [brandFilter, setBrandFilter] = useState("전체");
  const [searchFilter, setSearchFilter] = useState("");
  const [modelLineFilter, setModelLineFilter] = useState("전체");
  const [dialColorFilter, setDialColorFilter] = useState("전체");
  const [bezelFilter, setBezelFilter] = useState("전체");
  const [bandFilter, setBandFilter] = useState("전체");
  const [indexFilter, setIndexFilter] = useState("전체");
  const [yearFilter, setYearFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [sortOption, setSortOption] = useState("최신등록순");
  const [minPriceFilter, setMinPriceFilter] = useState("");
  const [maxPriceFilter, setMaxPriceFilter] = useState("");

  const isAudemarsPiguet = brandFilter === "AUDEMARS PIGUET";
  const isPatekPhilippe = brandFilter === "PATEK PHILIPPE";
  const isCartier = brandFilter === "CARTIER";
  const isOmega = brandFilter === "OMEGA";
  const isIwc = brandFilter === "IWC";
  const isBreitling = brandFilter === "BREITLING";
  const isVacheron = brandFilter === "VACHERON CONSTANTIN";
    const isHublot = brandFilter === "HUBLOT";
      const isTagHeuer = brandFilter === "TAG HEUER";
        const isALangeSohne = brandFilter === "A. LANGE & SOHNE";
  const isBreguet = brandFilter === "BREGUET";
  const isBlancpain = brandFilter === "BLANCPAIN";
  const isTudor = brandFilter === "TUDOR";
  const isGrandSeiko = brandFilter === "GRAND SEIKO";
  const isSeiko = brandFilter === "SEIKO";
  const isOris = brandFilter === "ORIS";
  const isLongines = brandFilter === "LONGINES";
  const isCasio = brandFilter === "CASIO";
  const isEtc = brandFilter === "기타브랜드";
        const hideBezelBandIndex =
    isAudemarsPiguet ||
    isPatekPhilippe ||
    isCartier ||
    isOmega ||
    isIwc ||
    isBreitling ||
    isVacheron ||
    isHublot ||
    isTagHeuer ||
    isALangeSohne ||
    isBreguet ||
    isBlancpain ||
    isTudor ||
    isGrandSeiko ||
    isSeiko ||
    isOris ||
    isLongines ||
isCasio ||
isEtc;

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
    if (brandFilter === "ROLEX") return rolexModelLineOptions;

    return [
      "전체",
      ...rolexModelLineOptions.filter((item) => item !== "전체"),
      ...audemarsPiguetModelLineOptions.filter((item) => item !== "전체"),
      ...patekPhilippeModelLineOptions.filter((item) => item !== "전체"),
      ...cartierModelLineOptions.filter((item) => item !== "전체"),
      ...omegaModelLineOptions.filter((item) => item !== "전체"),
      ...iwcModelLineOptions.filter((item) => item !== "전체"),
                  ...breitlingModelLineOptions.filter((item) => item !== "전체"),
            ...vacheronModelLineOptions.filter((item) => item !== "전체"),
      ...hublotModelLineOptions.filter((item) => item !== "전체"),
      ...tagHeuerModelLineOptions.filter((item) => item !== "전체"),
      ...aLangeSohneModelLineOptions.filter((item) => item !== "전체"),
      ...breguetModelLineOptions.filter((item) => item !== "전체"),
      ...blancpainModelLineOptions.filter((item) => item !== "전체"),
      ...tudorModelLineOptions.filter((item) => item !== "전체"),
      ...grandSeikoModelLineOptions.filter((item) => item !== "전체"),
      ...seikoModelLineOptions.filter((item) => item !== "전체"),
      ...orisModelLineOptions.filter((item) => item !== "전체"),
      ...longinesModelLineOptions.filter((item) => item !== "전체"),
      ...casioModelLineOptions.filter((item) => item !== "전체"),
...etcModelLineOptions.filter((item) => item !== "전체"),
];
  }, [brandFilter]);

  const searchPlaceholder = useMemo(() => {
    if (brandFilter === "AUDEMARS PIGUET") {
      return "예: 15500, 로얄오크, 제목";
    }
    if (brandFilter === "PATEK PHILIPPE") {
      return "예: 5711, 노틸러스, 제목";
    }
    if (brandFilter === "CARTIER") {
      return "예: WSSA0030, 발롱블루, 제목";
    }
    if (brandFilter === "OMEGA") {
      return "예: 220.10.41.21.03.001, 아쿠아테라, 제목";
    }
    if (brandFilter === "IWC") {
      return "예: IW329303, 빅파일럿, 제목";
    }
    if (brandFilter === "BREITLING") {
  return "예: AB0134101B1A1, 내비타이머, 제목";
}
        if (brandFilter === "VACHERON CONSTANTIN") {
      return "예: 4500V, 오버시즈, 제목";
    }
    if (brandFilter === "HUBLOT") {
      return "예: 301.SX.130.RX, 빅뱅, 제목";
    }
        if (brandFilter === "TAG HEUER") {
      return "예: CBN2010, 카레라, 제목";
    }
    if (brandFilter === "A. LANGE & SOHNE") {
      return "예: 101.032, 랑에1, 제목";
    }
    if (brandFilter === "BREGUET") {
      return "예: 5177BB, 클래식, 제목";
    }
    if (brandFilter === "BLANCPAIN") {
      return "예: 5015-1130, 피프티 패덤즈, 제목";
    }
    if (brandFilter === "TUDOR") {
      return "예: M79030N, 블랙베이, 제목";
    }
    if (brandFilter === "GRAND SEIKO") {
      return "예: SBGA211, 헤리티지, 제목";
    }
    if (brandFilter === "SEIKO") {
      return "예: SPB143, 프로스펙스, 제목";
    }
    if (brandFilter === "ORIS") {
      return "예: 01 733 7730 4135, 아퀴스, 제목";
    }
    if (brandFilter === "LONGINES") {
      return "예: L2.793.4.78.3, 마스터 컬렉션, 제목";
    }
    if (brandFilter === "CASIO") {
  return "예: GW-M5610, 지샥, 제목";
}
if (brandFilter === "기타브랜드") {
  return "예: 브랜드명 자유입력, 모델명 자유입력";
}
return "예: 116233, 데이저스트, 제목";
  }, [brandFilter]);

  useEffect(() => {
    const savedItems = localStorage.getItem("watchItems");

    if (!savedItems) {
      setWatchItems([]);
      return;
    }

    try {
      const parsedItems = JSON.parse(savedItems);
      if (Array.isArray(parsedItems)) {
        setWatchItems(parsedItems);
      } else {
        setWatchItems([]);
      }
    } catch {
      setWatchItems([]);
    }
  }, []);

  useEffect(() => {
    setModelLineFilter("전체");

    if (brandFilter === "AUDEMARS PIGUET") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "그린 (녹판)", "기타"].includes(
          dialColorFilter
        )
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "PATEK PHILIPPE") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "실버", "그린 (녹판)", "브라운", "기타"].includes(
          dialColorFilter
        )
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "CARTIER") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "샴페인",
          "브라운",
          "핑크",
          "그레이",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "OMEGA") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "브라운",
          "그레이",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "IWC") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "브라운",
          "그레이",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "BREITLING") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "브라운",
          "그레이",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "VACHERON CONSTANTIN") {
  setBezelFilter("전체");
  setBandFilter("전체");
  setIndexFilter("전체");

  if (
    ![
      "전체",
      "블랙 (검판)",
      "화이트 (흰판)",
      "실버",
      "블루 (청판)",
      "그린 (녹판)",
      "브라운",
      "그레이",
      "기타",
    ].includes(dialColorFilter)
  ) {
    setDialColorFilter("전체");
  }
}

    if (brandFilter === "HUBLOT") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "브라운",
          "그레이",
          "스켈레톤",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

        if (brandFilter === "TAG HEUER") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        ![
          "전체",
          "블랙 (검판)",
          "화이트 (흰판)",
          "실버",
          "블루 (청판)",
          "그린 (녹판)",
          "레드",
          "기타",
        ].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

        if (brandFilter === "A. LANGE & SOHNE") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "실버", "블랙 (검판)", "화이트 (흰판)", "블루 (청판)", "그레이", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "BREGUET") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "실버", "블랙 (검판)", "화이트 (흰판)", "블루 (청판)", "샴페인", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "BLANCPAIN") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "그린 (녹판)", "그레이", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "TUDOR") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "실버", "그린 (녹판)", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "GRAND SEIKO") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "화이트 (흰판)", "블랙 (검판)", "실버", "블루 (청판)", "그린 (녹판)", "핑크", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "SEIKO") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "실버", "그린 (녹판)", "오렌지", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "ORIS") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "그린 (녹판)", "화이트 (흰판)", "그레이", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "LONGINES") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "실버", "그린 (녹판)", "브라운", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "CASIO") {
      setBezelFilter("전체");
      setBandFilter("전체");
      setIndexFilter("전체");

      if (
        !["전체", "블랙 (검판)", "실버", "블루 (청판)", "그린 (녹판)", "화이트 (흰판)", "레드", "기타"].includes(dialColorFilter)
      ) {
        setDialColorFilter("전체");
      }
    }

    if (brandFilter === "기타브랜드") {
  setBezelFilter("전체");
  setBandFilter("전체");
  setIndexFilter("전체");

  if (
    ![
      "전체",
      "블랙 (검판)",
      "화이트 (흰판)",
      "실버",
      "블루 (청판)",
      "그린 (녹판)",
      "브라운",
      "그레이",
      "기타",
    ].includes(dialColorFilter)
  ) {
    setDialColorFilter("전체");
  }
}

  }, [brandFilter, dialColorFilter]);

  const dialColorOptions = useMemo(() => {
    if (brandFilter === "AUDEMARS PIGUET") {
      return ["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "그린 (녹판)", "기타"];
    }

    if (brandFilter === "PATEK PHILIPPE") {
      return ["전체", "블랙 (검판)", "블루 (청판)", "화이트 (흰판)", "실버", "그린 (녹판)", "브라운", "기타"];
    }

    if (brandFilter === "CARTIER") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "샴페인",
        "브라운",
        "핑크",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "OMEGA") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "브라운",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "IWC") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "브라운",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "BREITLING") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "브라운",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "VACHERON CONSTANTIN") {
  return [
    "전체",
    "블랙 (검판)",
    "화이트 (흰판)",
    "실버",
    "블루 (청판)",
    "그린 (녹판)",
    "브라운",
    "그레이",
    "기타",
  ];
}

    if (brandFilter === "HUBLOT") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "브라운",
        "그레이",
        "스켈레톤",
        "기타",
      ];
    }

        if (brandFilter === "TAG HEUER") {
      return [
        "전체",
        "블랙 (검판)",
        "화이트 (흰판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "레드",
        "기타",
      ];
    }

        if (brandFilter === "A. LANGE & SOHNE") {
      return [
        "전체",
        "실버",
        "블랙 (검판)",
        "화이트 (흰판)",
        "블루 (청판)",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "BREGUET") {
      return [
        "전체",
        "실버",
        "블랙 (검판)",
        "화이트 (흰판)",
        "블루 (청판)",
        "샴페인",
        "기타",
      ];
    }

    if (brandFilter === "BLANCPAIN") {
      return [
        "전체",
        "블랙 (검판)",
        "블루 (청판)",
        "화이트 (흰판)",
        "그린 (녹판)",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "TUDOR") {
      return [
        "전체",
        "블랙 (검판)",
        "블루 (청판)",
        "화이트 (흰판)",
        "실버",
        "그린 (녹판)",
        "기타",
      ];
    }

    if (brandFilter === "GRAND SEIKO") {
      return [
        "전체",
        "화이트 (흰판)",
        "블랙 (검판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "핑크",
        "기타",
      ];
    }

    if (brandFilter === "SEIKO") {
      return [
        "전체",
        "블랙 (검판)",
        "블루 (청판)",
        "화이트 (흰판)",
        "실버",
        "그린 (녹판)",
        "오렌지",
        "기타",
      ];
    }

    if (brandFilter === "ORIS") {
      return [
        "전체",
        "블랙 (검판)",
        "블루 (청판)",
        "그린 (녹판)",
        "화이트 (흰판)",
        "그레이",
        "기타",
      ];
    }

    if (brandFilter === "LONGINES") {
      return [
        "전체",
        "블랙 (검판)",
        "블루 (청판)",
        "화이트 (흰판)",
        "실버",
        "그린 (녹판)",
        "브라운",
        "기타",
      ];
    }

    if (brandFilter === "CASIO") {
      return [
        "전체",
        "블랙 (검판)",
        "실버",
        "블루 (청판)",
        "그린 (녹판)",
        "화이트 (흰판)",
        "레드",
        "기타",
      ];
    }

    if (brandFilter === "기타브랜드") {
  return [
    "전체",
    "블랙 (검판)",
    "화이트 (흰판)",
    "실버",
    "블루 (청판)",
    "그린 (녹판)",
    "브라운",
    "그레이",
    "기타",
  ];
}

    return [
      "전체",
      "블랙 (검판)",
      "화이트 (흰판)",
      "샴페인",
      "블루 (청판)",
      "초코",
      "오베르진",
      "로즈",
      "선더스트",
      "다크로듐",
      "올리브그린",
      "브론즈",
      "아이스블루",
      "핑크",
      "슬레이트",
      "다크그레이",
      "실버",
      "컴퓨터판",
      "자개판",
      "스프라이트",
      "다이아몬드 파베",
      "말라카이트",
      "메테오라이트",
      "기타",
    ];
  }, [brandFilter]);

  const bezelOptions = ["전체", "플루티드베젤", "돔베젤 (스무스)", "다이아베젤", "기타"];
  const bandOptions = ["전체", "쥬빌레 (쥬빌리)", "오이스터", "오이스터플렉스(러버)", "기타"];
  const indexOptions = ["전체", "바인덱스", "10point", "로마", "로마69DIA", "아라비안", "도트", "기타"];

  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const years = Array.from(
      { length: currentYear - 1950 + 1 },
      (_, i) => String(currentYear - i)
    );
    return ["전체", ...years];
  }, []);

  const filteredItems = useMemo(() => {
    const filtered = watchItems.filter((item) => {
      const itemPrice = Number(item.price || 0);
      const minPrice = minPriceFilter === "" ? null : Number(minPriceFilter);
      const maxPrice = maxPriceFilter === "" ? null : Number(maxPriceFilter);
      const keyword = searchFilter.toLowerCase().trim();

      const matchBrand =
        brandFilter === "전체" || item.brand === brandFilter;

      const matchKeyword =
        keyword === "" ||
        (item.modelName || "").toLowerCase().includes(keyword) ||
        (item.modelLine || "").toLowerCase().includes(keyword) ||
        (item.title || "").toLowerCase().includes(keyword);

      const matchModelLine =
        modelLineFilter === "전체" || (item.modelLine || "") === modelLineFilter;

      const matchDialColor =
        dialColorFilter === "전체" || item.dialColor === dialColorFilter;

      const matchBezel =
        hideBezelBandIndex ||
        bezelFilter === "전체" ||
        item.bezel === bezelFilter;

      const matchBand =
        hideBezelBandIndex ||
        bandFilter === "전체" ||
        item.band === bandFilter;

      const matchIndex =
        hideBezelBandIndex ||
        indexFilter === "전체" ||
        item.indexType === indexFilter;

      const matchYear =
        yearFilter === "전체" || item.year === yearFilter;

      const matchStatus =
        statusFilter === "전체" || (item.status || "판매중") === statusFilter;

      const matchMinPrice =
        minPrice === null || Number.isNaN(minPrice) || itemPrice >= minPrice;

      const matchMaxPrice =
        maxPrice === null || Number.isNaN(maxPrice) || itemPrice <= maxPrice;

      return (
        matchBrand &&
        matchKeyword &&
        matchModelLine &&
        matchDialColor &&
        matchBezel &&
        matchBand &&
        matchIndex &&
        matchYear &&
        matchStatus &&
        matchMinPrice &&
        matchMaxPrice
      );
    });

    const sorted = [...filtered];

    if (sortOption === "가격높은순") {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortOption === "가격낮은순") {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else {
      sorted.sort((a, b) => b.id - a.id);
    }

    return sorted;
  }, [
    watchItems,
    brandFilter,
    searchFilter,
    modelLineFilter,
    dialColorFilter,
    bezelFilter,
    bandFilter,
    indexFilter,
    yearFilter,
    statusFilter,
    sortOption,
    minPriceFilter,
    maxPriceFilter,
    hideBezelBandIndex,
  ]);

  const handleDelete = (id: number) => {
    const ok = confirm("이 게시물을 삭제하시겠습니까?");
    if (!ok) return;

    const updatedItems = watchItems.filter((item) => item.id !== id);
    setWatchItems(updatedItems);
    localStorage.setItem("watchItems", JSON.stringify(updatedItems));
  };

  const handleResetFilters = () => {
    setBrandFilter("전체");
    setSearchFilter("");
    setModelLineFilter("전체");
    setDialColorFilter("전체");
    setBezelFilter("전체");
    setBandFilter("전체");
    setIndexFilter("전체");
    setYearFilter("전체");
    setStatusFilter("전체");
    setSortOption("최신등록순");
    setMinPriceFilter("");
    setMaxPriceFilter("");
  };

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold tracking-[0.2em]">MARKET</h1>

        <div className="mb-6 flex flex-wrap gap-3">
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
].map((brand) => (
            <button
              key={brand}
              onClick={() => setBrandFilter(brand)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                brandFilter === brand
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/70 hover:bg-white/10"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">필터</h2>
            </div>

            <div className="mt-2 flex gap-2">
              <button
                onClick={() => setStatusFilter("판매완료")}
                className="rounded-lg border border-green-400/40 px-3 py-1 text-sm text-green-300 hover:bg-green-500/10"
              >
                판매완료만 보기
              </button>

              <button
                onClick={() => setStatusFilter("전체")}
                className="rounded-lg border border-white/20 px-3 py-1 text-sm hover:bg-white/10"
              >
                전체보기
              </button>
            </div>

            <div className="w-full md:w-[220px]">
              <label className="mb-2 block text-sm text-white/70">정렬</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              >
                <option value="최신등록순">최신등록순</option>
                <option value="가격높은순">가격높은순</option>
                <option value="가격낮은순">가격낮은순</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
            >
              필터 초기화
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
            <div>
              <label className="mb-2 block text-sm text-white/70">검색</label>
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">모델라인</label>
              <select
                value={modelLineFilter}
                onChange={(e) => setModelLineFilter(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              >
                {modelLineOptions.map((option, index) => (
                  <option key={`${option}-${index}`} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">다이얼 색상</label>
              <select
                value={dialColorFilter}
                onChange={(e) => setDialColorFilter(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              >
                {dialColorOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {!hideBezelBandIndex && (
              <div>
                <label className="mb-2 block text-sm text-white/70">베젤</label>
                <select
                  value={bezelFilter}
                  onChange={(e) => setBezelFilter(e.target.value)}
                  className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
                >
                  {bezelOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!hideBezelBandIndex && (
              <div>
                <label className="mb-2 block text-sm text-white/70">밴드</label>
                <select
                  value={bandFilter}
                  onChange={(e) => setBandFilter(e.target.value)}
                  className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
                >
                  {bandOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!hideBezelBandIndex && (
              <div>
                <label className="mb-2 block text-sm text-white/70">인덱스</label>
                <select
                  value={indexFilter}
                  onChange={(e) => setIndexFilter(e.target.value)}
                  className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
                >
                  {indexOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm text-white/70">연식</label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              >
                {yearOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">판매상태</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              >
                <option value="전체">전체</option>
                <option value="판매중">판매중</option>
                <option value="예약중">예약중</option>
                <option value="판매완료">판매완료</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">최소가격</label>
              <input
                type="number"
                inputMode="numeric"
                value={minPriceFilter}
                onChange={(e) => setMinPriceFilter(e.target.value)}
                placeholder="예: 10000000"
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">최대가격</label>
              <input
                type="number"
                inputMode="numeric"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(e.target.value)}
                placeholder="예: 20000000"
                className="w-full rounded-lg bg-white px-3 py-3 text-black outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4 text-sm text-white/60">
          <div>총 {filteredItems.length}개</div>
          <div>
            판매완료 {filteredItems.filter((item) => item.status === "판매완료").length}개
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-white/60">
            등록된 시계가 없거나 필터 결과가 없습니다.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredItems.map((item) => (
              <WatchCard
                key={item.id}
                item={item}
                onDelete={() => handleDelete(item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}