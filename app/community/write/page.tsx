"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  COMMUNITY_STORAGE_KEY,
  type CommunityPost,
  defaultCommunityPosts,
  getTodayText,
} from "../communityData";

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const maxWidth = 1000;
        const maxHeight = 1000;

        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("canvas error"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        const compressed = canvas.toDataURL("image/jpeg", 0.7);
        resolve(compressed);
      };

      img.onerror = () => reject(new Error("image load error"));
      img.src = reader.result as string;
    };

    reader.onerror = () => reject(new Error("file read error"));
    reader.readAsDataURL(file);
  });
}

export default function CommunityWritePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [isImageLoading, setIsImageLoading] = useState(false);

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("이미지 파일이 너무 큽니다. 10MB 이하만 업로드하세요.");
      return;
    }

    try {
      setIsImageLoading(true);
      const compressedImage = await resizeImage(file);
      setImage(compressedImage);
    } catch {
      alert("이미지 처리 중 오류가 발생했습니다.");
    } finally {
      setIsImageLoading(false);
    }
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedAuthor || !trimmedContent) {
      alert("제목, 작성자, 내용을 모두 입력하세요.");
      return;
    }

    if (isImageLoading) {
      alert("이미지 처리 중입니다. 잠시 후 다시 등록하세요.");
      return;
    }

    let currentPosts: CommunityPost[] = defaultCommunityPosts;

    const savedPosts = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (savedPosts) {
      try {
        currentPosts = JSON.parse(savedPosts) as CommunityPost[];
      } catch {
        currentPosts = defaultCommunityPosts;
      }
    }

    const nextId =
      currentPosts.length > 0
        ? Math.max(...currentPosts.map((post) => post.id)) + 1
        : 1;

    const newPost: CommunityPost = {
      id: nextId,
      title: trimmedTitle,
      author: trimmedAuthor,
      content: trimmedContent,
      date: getTodayText(),
      views: 0,
      likes: 0,
      image: image || undefined,
    };

    try {
      const updatedPosts = [...currentPosts, newPost];
      localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(updatedPosts));
      router.push("/community");
    } catch {
      alert("이미지가 너무 커서 저장할 수 없습니다. 더 작은 이미지를 선택하세요.");
    }
  };

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold tracking-[0.2em]">글쓰기</h1>

        <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6">
          <div>
            <label className="mb-2 block text-sm text-white/70">제목</label>
            <input
              type="text"
              placeholder="제목을 입력하세요"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">작성자</label>
            <input
              type="text"
              placeholder="작성자명을 입력하세요"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">내용</label>
            <textarea
              placeholder="내용을 입력하세요"
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">이미지 첨부</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white"
            />

            {isImageLoading && (
              <div className="mt-3 text-sm text-white/60">이미지 처리 중...</div>
            )}

            {image && !isImageLoading && (
              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <img
                  src={image}
                  alt="미리보기"
                  className="max-h-[420px] w-full object-contain bg-black"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => router.push("/community")}
              className="rounded-xl border border-white/10 px-5 py-3 text-white/70"
            >
              취소
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-xl bg-white px-5 py-3 font-semibold text-black"
            >
              등록
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}