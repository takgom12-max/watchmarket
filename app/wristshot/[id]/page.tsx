"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  WRISTSHOT_STORAGE_KEY,
  type WristshotPost,
} from "../wristshotData";

export default function WristshotDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState<WristshotPost | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(WRISTSHOT_STORAGE_KEY);
    if (!saved) return;

    try {
      const list: WristshotPost[] = JSON.parse(saved);
      const found = list.find((p) => p.id === Number(id)) || null;
      setPost(found);
    } catch {
      setPost(null);
    }
  }, [id]);

  if (!post) {
    return (
      <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-2xl font-bold">게시글을 찾을 수 없습니다.</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-2xl font-bold">{post.title}</h1>

        <div className="mb-6 text-sm text-white/60">
          작성자: {post.author} · {post.date}
        </div>

        <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-white/5">
          <img
            src={post.image}
            alt={post.title}
            className="max-h-[620px] w-full object-contain bg-black"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-6 leading-relaxed">
          {post.content}
        </div>
      </div>
    </main>
  );
}