export type CommunityPost = {
  id: number;
  title: string;
  author: string;
  content: string;
  date: string;
  views: number;
  likes?: number;
  image?: string;
  isNotice?: boolean;
};

export const COMMUNITY_STORAGE_KEY = "watchmarket-community-posts";

export const defaultCommunityPosts: CommunityPost[] = [
  {
    id: 1,
    title: "롤렉스 데이저스트 질문드립니다",
    author: "유저1",
    content: "데이저스트 구매 고민 중인데 어떤 조합이 가장 무난한지 궁금합니다.",
    date: "03-27",
    views: 12,
    likes: 0,
  },
  {
    id: 2,
    title: "서브마리너 흑콤 시세 문의",
    author: "유저2",
    content: "최근 흑콤 시세가 어느 정도인지 아시는 분 계신가요?",
    date: "03-27",
    views: 24,
    likes: 0,
  },
  {
    id: 3,
    title: "오메가 씨마스터 착용감 어떤가요?",
    author: "유저3",
    content: "실사용 기준으로 착용감이 궁금합니다.",
    date: "03-27",
    views: 36,
    likes: 0,
  },
  {
    id: 4,
    title: "까르띠에 산토스 스몰 vs 미디움",
    author: "유저4",
    content: "실착 만족도 기준으로 어떤 사이즈가 더 좋은지 궁금합니다.",
    date: "03-27",
    views: 48,
    likes: 0,
  },
  {
    id: 5,
    title: "튜더 블랙베이 구매 고민",
    author: "유저5",
    content: "입문용으로 블랙베이 괜찮을까요?",
    date: "03-27",
    views: 60,
    likes: 0,
  },
];

export function getTodayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}