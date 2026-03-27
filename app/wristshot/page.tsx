"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  WRISTSHOT_STORAGE_KEY,
  type WristshotPost,
  defaultWristshotPosts,
} from "./wristshotData";

const WRISTSHOT_ADMIN_KEY = "watchmarket-wristshot-admin-mode";

export default function WristshotPage() {
  const [posts, setPosts] = useState<WristshotPost[]>([]);
  const [adminMode, setAdminMode] = useState(false);

  useEffect(() => {
    const savedAdminMode = localStorage.getItem(WRISTSHOT_ADMIN_KEY);
    setAdminMode(savedAdminMode === "true");

    const savedPosts = localStorage.getItem(WRISTSHOT_STORAGE_KEY);

    if (!savedPosts) {
      localStorage.setItem(
        WRISTSHOT_STORAGE_KEY,
        JSON.stringify(defaultWristshotPosts)
      );
      setPosts([]);
      return;
    }

    try {
      setPosts(JSON.parse(savedPosts) as WristshotPost[]);
    } catch {
      localStorage.setItem(
        WRISTSHOT_STORAGE_KEY,
        JSON.stringify(defaultWristshotPosts)
      );
      setPosts([]);
    }
  }, []);

  const handleToggleAdmin = () => {
    const nextValue = !adminMode;
    setAdminMode(nextValue);
    localStorage.setItem(WRISTSHOT_ADMIN_KEY, String(nextValue));
  };

  const handleDelete = (id: number) => {
    const ok = window.confirm("이 게시글을 삭제하시겠습니까?");
    if (!ok) return;

    const updatedPosts = posts.filter((post) => post.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem(WRISTSHOT_STORAGE_KEY, JSON.stringify(updatedPosts));
  };

  const sortedPosts = posts.slice().sort((a, b) => b.id - a.id);

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-[0.2em]">시계착샷</h1>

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
            href="/wristshot/write"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
          >
            업로드
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="grid grid-cols-12 border-b border-white/10 px-5 py-3 text-xs text-white/40">
            <div className="col-span-2">사진</div>
            <div className="col-span-4">제목</div>
            <div className="col-span-2 text-center">작성자</div>
            <div className="col-span-2 text-center">작성일</div>
            <div className="col-span-1 text-right">관리</div>
            <div className="col-span-1 text-right">삭제</div>
          </div>

          {sortedPosts.length === 0 ? (
            <div className="px-5 py-12 text-center text-white/50">
              아직 등록된 착샷이 없습니다.
            </div>
          ) : (
            sortedPosts.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 items-center border-b border-white/5 px-5 py-4 hover:bg-white/5"
              >
                <Link
                  href={`/wristshot/${item.id}`}
                  className="col-span-2 block"
                >
                  <div className="h-20 w-20 overflow-hidden rounded-lg border border-white/10 bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>

                <Link
                  href={`/wristshot/${item.id}`}
                  className="col-span-4 block pr-4"
                >
                  <div className="line-clamp-1 text-sm font-medium">
                    {item.title}
                  </div>
                  <div className="mt-1 line-clamp-1 text-xs text-white/45">
                    {item.content}
                  </div>
                </Link>

                <div className="col-span-2 text-center text-sm text-white/60">
                  {item.author}
                </div>

                <div className="col-span-2 text-center text-sm text-white/40">
                  {item.date}
                </div>

                <div className="col-span-1 text-right text-xs text-white/20">
                  -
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
            ))
          )}
        </div>
      </div>
    </main>
  );
}