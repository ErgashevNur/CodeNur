// app/blog/page.jsx
"use client";
import Link from "next/link";

const posts = [
  {
    id: 1,
    title: "Kotibam.uz: Ovoz va AI bilan CRM",
    date: "2026-05-01",
    slug: "kotibam-loyihasi",
    tag: "AI",
    content: "Oddiy CRM emas — ovoz orqali lead qo'shish va ROP AI tizimi. Sotuv operatorining real natijalariga qarab leadlarni avtomatik taqsimlash.",
  },
  {
    id: 2,
    title: "Jahonbozori.uz: 33 gektar platformasini qanday qurdim",
    date: "2026-04-10",
    slug: "jahonbozori-loyihasi",
    tag: "Loyiha",
    content: "Xalqaro savdo markazi uchun sotuv, hisobot va logistika modullarini o'z ichiga olgan to'liq raqamli platforma.",
  },
  {
    id: 3,
    title: "Prompt Engineering: AI bilan ishlashning amaliy sirlari",
    date: "2026-03-15",
    slug: "prompt-engineering",
    tag: "AI",
    content: "Yaxshi prompt yozish — bu san'at. Real loyihalarda OpenAI bilan ishlagan tajribamdan 7 ta amaliy usul.",
  },
  {
    id: 4,
    title: "Frontend loyihalarga AI qo'shish: boshlang'ich qo'llanma",
    date: "2026-02-20",
    slug: "frontend-ai-integratsiya",
    tag: "Tutorial",
    content: "Next.js loyihasiga OpenAI API ni qanday ulash, streaming response, xatolarni boshqarish — hamma narsa amaliy misollarda.",
  },
];

const tagColors = {
  AI: "bg-amber-100 text-amber-700",
  Loyiha: "bg-blue-100 text-blue-700",
  Tutorial: "bg-emerald-100 text-emerald-700",
};

export default function Blog() {
  return (
    <div className="max-w-screen-lg mx-auto px-5 py-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-10 border-b border-zinc-200 pb-6">
        <div>
          <p className="text-xs font-mono text-zinc-400 mb-1 uppercase tracking-widest">
            Writing
          </p>
          <h1 className="text-4xl font-bold">Blog</h1>
        </div>
        <span className="text-sm text-zinc-400 font-mono mb-1">
          {posts.length} ta post
        </span>
      </div>

      {/* Posts */}
      <div className="space-y-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`}>
            <div className="group flex items-start justify-between gap-4 rounded-xl border border-zinc-100 p-5 hover:border-zinc-300 hover:bg-zinc-50 transition-all duration-200">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      tagColors[post.tag] || "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    {post.tag}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono">
                    {post.date}
                  </span>
                </div>
                <h2 className="font-semibold text-base text-zinc-900 mb-1 group-hover:text-black">
                  {post.title}
                </h2>
                <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                  {post.content}
                </p>
              </div>
              <span className="text-zinc-300 group-hover:text-zinc-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-lg shrink-0 mt-1">
                ↗
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
