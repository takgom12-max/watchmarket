"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  COMMUNITY_STORAGE_KEY,
  type CommunityPost,
  defaultCommunityPosts,
} from "../communityData";

export default function CommunityDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  const [post, setPost] = useState<CommunityPost | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(COMMUNITY_STORAGE_KEY);

    let list: CommunityPost[] = defaultCommunityPosts;

    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch {
        list = defaultCommunityPosts;
      }
    }

    const index = list.findIndex((p) => p.id === id);
    if (index === -1) return;

    list[index].views += 1;
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(list));

    setPost(list[index]);
  }, [id]);

  const handleLike = () => {
    if (!post) return;

    const saved = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (!saved) return;

    const list: CommunityPost[] = JSON.parse(saved);
    const index = list.findIndex((p) => p.id === id);

    if (index === -1) return;

    list[index].likes = (list[index].likes ?? 0) + 1;

    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(list));
    setPost({ ...list[index] });
  };

  if (!post) return <div className="text-white p-10">없음</div>;

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-2xl font-bold">{post.title}</h1>

        <div className="mb-4 text-sm text-white/60">
          {post.author} · {post.date}
        </div>

        <div className="mb-4 text-sm text-white/50">
          조회수 {post.views} · 추천 {post.likes ?? 0}
        </div>

        <button
          onClick={handleLike}
          className="mb-6 rounded-xl bg-white px-5 py-2 text-black"
        >
          👍 추천하기
        </button>

        {post.image && <img src={post.image} className="mb-6 rounded-xl" />}

        <div className="rounded-xl border border-white/10 p-6">
          {post.content}
        </div>
      </div>
    </main>
  );
}