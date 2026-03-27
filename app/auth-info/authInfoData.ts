export type AuthInfoPost = {
  id: number;
  title: string;
  author: string;
  content: string;
  date: string;
  views: number;
  image?: string;
  isNotice?: boolean;
};

export const AUTH_INFO_STORAGE_KEY = "watchmarket-auth-info-posts";

export const defaultAuthInfoPosts: AuthInfoPost[] = [
  {
    id: 1,
    title: "롤렉스 정품 감별 포인트 공유",
    author: "관리자",
    content: "다이얼 인쇄, 각인, 브레이슬릿 마감 등 기본 감별 포인트를 확인하세요.",
    date: "03-27",
    views: 18,
    isNotice: true,
  },
  {
    id: 2,
    title: "까르띠에 산토스 감정 체크사항",
    author: "관리자",
    content: "나사 마감, 케이스 쉐입, 브레이슬릿 연결부를 꼭 확인하세요.",
    date: "03-27",
    views: 14,
    isNotice: true,
  },
];

export function getTodayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}