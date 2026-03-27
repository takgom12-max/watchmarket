export type WristshotPost = {
  id: number;
  title: string;
  author: string;
  content: string;
  image: string;
  date: string;
};

export const WRISTSHOT_STORAGE_KEY = "watchmarket-wristshot-posts";

export const defaultWristshotPosts: WristshotPost[] = [];

export function getTodayText() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}