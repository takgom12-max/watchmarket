"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  COMMUNITY_STORAGE_KEY,
  type CommunityPost,
  defaultCommunityPosts,
} from "./communityData";

const COMMUNITY_ADMIN_KEY = "watchmarket-community-admin-mode";

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(defaultCommunityPosts);
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    const savedAdminMode = localStorage.getItem(COMMUNITY_ADMIN_KEY);
    setAdminMode(savedAdminMode === "true");

    const savedPosts = localStorage.getItem(COMMUNITY_STORAGE_KEY);

    if (!savedPosts) {
      localStorage.setItem(
        COMMUNITY_STORAGE_KEY,
        JSON.stringify(defaultCommunityPosts)
      );
      setPosts(defaultCommunityPosts);
      return;
    }

    try {
      const parsedPosts = JSON.parse(savedPosts) as CommunityPost[];
      setPosts(parsedPosts);
    } catch {
      localStorage.setItem(
        COMMUNITY_STORAGE_KEY,
        JSON.stringify(defaultCommunityPosts)
      );
      setPosts(defaultCommunityPosts);
    }
  }, []);

  const handleToggleAdmin = () => {
    const nextValue = !adminMode;
    setAdminMode(nextValue);
    localStorage.setItem(COMMUNITY_ADMIN_KEY, String(nextValue));
  };

  const handleDelete = (id: number) => {
    const ok = window.confirm("이 게시글을 삭제하시겠습니까?");
    if (!ok) return;

    const updatedPosts = posts.filter((post) => post.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(updatedPosts));
  };

  const sortedPosts = posts.slice().sort((a, b) => b.id - a.id);

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-[0.2em]">자유게시판</h1>

            <button
              type="button"
              onClick={handleToggleAdmin}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold ${
                adminMode
                  ? "border-red-500/40 bg-red-500/10 text-red-300"
                  : "border-white/10 bg-white/5 text-white/70"
              }`}
            >
              {adminMode ? "관리자 ON" : "관리자 OFF"}
            </button>
          </div>

          <Link
            href="/community/write"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
          >
            글쓰기
          </Link>
        </div>

        <div className="mb-6 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-red-400">공지</span>
              <span className="text-sm">시계 거래 시 사기 주의 안내</span>
            </div>
            <span className="text-xs text-white/50">관리자</span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-red-400">공지</span>
              <span className="text-sm">정품 인증 관련 필독</span>
            </div>
            <span className="text-xs text-white/50">관리자</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="grid grid-cols-12 border-b border-white/10 px-5 py-3 text-xs text-white/40">
            <div className="col-span-1">번호</div>
            <div className="col-span-5">제목</div>
            <div className="col-span-2 text-center">작성자</div>
            <div className="col-span-2 text-center">작성일</div>
            <div className="col-span-1 text-right">조회</div>
            <div className="col-span-1 text-right">관리</div>
          </div>

          {sortedPosts.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 items-center border-b border-white/5 px-5 py-4 text-sm hover:bg-white/5"
            >
              <div className="col-span-1 text-white/50">{item.id}</div>

              <Link
                href={`/community/${item.id}`}
                className="col-span-5 block pr-4"
              >
                <div className="line-clamp-1">{item.title}</div>
              </Link>

              <div className="col-span-2 text-center text-white/60">
                {item.author}
              </div>

              <div className="col-span-2 text-center text-white/40">
                {item.date}
              </div>

              <div className="col-span-1 text-right text-white/40">
                {item.views}
              </div>

              <div className="col-span-1 flex justify-end">
                {adminMode ? (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg border border-red-500/30 px-3 py-1 text-xs text-red-300 hover:bg-red-500/10"
                  >
                    삭제
                  </button>
                ) : (
                  <span className="text-xs text-white/20">-</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}