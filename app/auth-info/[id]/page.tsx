"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  AUTH_INFO_STORAGE_KEY,
  type AuthInfoPost,
  defaultAuthInfoPosts,
} from "../authInfoData";

export default function AuthInfoDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const [post, setPost] = useState<AuthInfoPost | null>(null);

  useEffect(() => {
    const savedPosts = localStorage.getItem(AUTH_INFO_STORAGE_KEY);

    let currentPosts: AuthInfoPost[] = defaultAuthInfoPosts;

    if (savedPosts) {
      try {
        currentPosts = JSON.parse(savedPosts) as AuthInfoPost[];
      } catch {
        currentPosts = defaultAuthInfoPosts;
      }
    }

    const foundPost = currentPosts.find((item) => item.id === id) || null;
    setPost(foundPost);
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
          작성자: {post.author} · {post.date} · 조회수 {post.views}
        </div>

        {post.image && (
          <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <img
              src={post.image}
              alt={post.title}
              className="max-h-[520px] w-full object-contain bg-black"
            />
          </div>
        )}

        <div className="rounded-xl border border-white/10 bg-white/5 p-6 leading-relaxed">
          {post.content}
        </div>
      </div>
    </main>
  );
}