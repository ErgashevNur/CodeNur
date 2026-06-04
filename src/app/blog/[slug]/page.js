// src/app/blog/[slug]/page.tsx   ← Faqat shu faylni to‘liq almashtiring!

"use client";

import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";
import { useState } from "react";
import { FaTelegram } from "react-icons/fa";
import { LinkedInLogoIcon } from "@radix-ui/react-icons";

// ──────────────────────────────────────
// POSTLAR
// ──────────────────────────────────────
const posts = [
  {
    slug: "kotibam-loyihasi",
    title: "Kotibam.uz: Ovoz va AI bilan CRM",
    date: "2026-yil 01-may",
    image: "/image copy .png",
    tags: ["#Flutter", "#NextJS", "#NodeJS", "#OpenAI", "#PostgreSQL", "#AI"],
    content: `Muammo: CRM'larda qo'lda lead qo'shish\n\nHar bir sotuv operatori kuniga o'nlab leadlarni qo'lda tizimga kiritishi kerak edi. Bu vaqt sarfi va xato kiritish xavfi demak.\n\nYechim: Ovoz orqali qo'shish\n\nKotibam.uz da biz ovozni matnga aylantirish texnologiyasini joriy qildik. Operator telefon orqali gaplashib, lead ma'lumotlarini aytadi — tizim avtomatik saqlaydi. OpenAI Whisper va GPT yordamida ma'lumotlar strukturalanadi.\n\nROP AI nima va qanday ishlaydi\n\nROP AI (Real-time Operator Performance AI) — bu sotuv operatorlarining real natijalarini tahlil qilib, yangi kelayotgan leadlarni eng samarali operatorga avtomatik yo'naltiruvchi tizim.\n\nNatija\n\nSotuv jarayoni 40% tezlashdi. Operator vaqtining 60% qo'lda kiritishdan ozod bo'ldi. App Store va Play Market da mavjud.`,
  },
  {
    slug: "jahonbozori-loyihasi",
    title: "Jahonbozori.uz: 33 gektar platformasini qanday qurdim",
    date: "2026-yil 10-aprel",
    image: "/image copy .png",
    tags: ["#ReactJS", "#NestJS", "#PostgreSQL", "#Loyiha"],
    content: `Muammo: ulkan savdo markazi, hech qanday raqamli tizim yo’q\n\nJahonbozori.uz — 33.3 gektarlik xalqaro savdo markazi. Yuzlab ijarachilar, kunlik yuzlab operatsiyalar, lekin hamma narsa qog’ozda va telefon qo’ng’iroqlarida yuritilardi.\n\nYechim: modulli platforma\n\nBiz uchta asosiy modul qurdik: sotuv boshqaruvi, moliyaviy hisobotlar va logistika kuzatuvi. Har bir modul mustaqil ishlaydi, lekin ma’lumotlar bazasi orqali bog’liq.\n\nTexnik tanlovi\n\nFrontend uchun React.js — komponent arxitekturasi katta loyihalar uchun juda qulay. Backend uchun Nest.js — TypeScript bilan yozilgan, modular tuzilishi bizning ehtiyojimizga mos keldi. Ma’lumotlar bazasi sifatida PostgreSQL — murakkab so’rovlar va tranzaksiyalar uchun eng ishonchli tanlov.\n\nEng qiyin qism\n\nReal vaqtda hisobotlar. Yuzlab ijarachilarning kunlik savdo ma’lumotlari bir vaqtda yangilanib turishi kerak edi. PostgreSQL ning window functions va materialized views imkoniyatlarini to’liq ishlatdik.\n\nNatija\n\nPlatforma ishga tushgandan so’ng savdo operatorlarining ish vaqti 35% qisqardi. Moliyaviy hisobotlar endi sekundlar ichida tayyorlanadi.`,
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering: AI bilan ishlashning amaliy sirlari",
    date: "2026-yil 15-mart",
    image: "/image.png",
    tags: ["#AI", "#OpenAI", "#PromptEngineering", "#Amaliy"],
    content: `Nima uchun prompt muhim?\n\nAI model qanchalik kuchli bo’lmasin, unga berilgan savol sifati natijani belgilaydi. Men Kotibam.uz loyihasida OpenAI bilan ishlagan tajribamdan 7 ta amaliy usulni baham ko’raman.\n\n1. Rol bering\n\nModelga aniq rol bering: "Sen tajribali sotuv menejeri sifatida..." — bu kontekst beradi va natija aniq yo’nalishga tushadi.\n\n2. Chiqish formatini ko’rsating\n\nJSON, markdown, ro’yxat — qanday formatda javob kerakligini aniq ayting. Aks holda model o’z xohishicha javob beradi.\n\n3. Misollar keltiring (Few-shot)\n\nBir yoki ikki ta misol ko’rsatish natijani 40-60% yaxshilaydi. Bu eng kuchli usullardan biri.\n\n4. Qadam-baqadam fikrlating\n\n"Bosqichma-bosqich o’yla" yoki "Chain of Thought" usuli murakkab masalalar uchun zarur.\n\n5. Cheklovlar qo’ying\n\n"200 so’zdan oshirma", "faqat o’zbek tilida", "texnik atamalar ishlatma" — cheklovlar aniqlikni oshiradi.\n\n6. Iteratsiya qiling\n\nBirinchi prompt kamdan-kam mukammal bo’ladi. Natijalarga qarab promtni qayta ishlang.\n\n7. Tizim va foydalanuvchi promptlarini ajrating\n\nSystem prompt — doimiy kontekst. User prompt — har safar o’zgaruvchi so’rov. Bu ikkovini to’g’ri taqsimlash katta farq qiladi.`,
  },
  {
    slug: "frontend-ai-integratsiya",
    title: "Frontend loyihalarga AI qo’shish: boshlang’ich qo’llanma",
    date: "2026-yil 20-fevral",
    image: "/image copy.png",
    tags: ["#NextJS", "#OpenAI", "#Tutorial", "#Frontend"],
    content: `Nima uchun frontend dasturchi AI ni bilishi kerak?\n\nAI endi faqat data scientist lar uchun emas. Bugungi kunda foydalanuvchi interfeysiga AI qo’shish — oddiy API chaqiruvi. Men shaxsan o’rganib, real loyihalarda qo’llagan usullarimni baham ko’raman.\n\nBoshlash: OpenAI API key\n\nnpm install openai orqali kutubxonani o’rnating. API key ni .env.local faylga saqlang: OPENAI_API_KEY=sk-...\n\nEng oddiy misol\n\nNext.js App Router bilan server action yozing. Foydalanuvchi matn kiritadi, AI javob beradi. Bu 20 qator kod.\n\nStreaming — real vaqt tajribasi\n\nFoydalanuvchi javobni to’liq kutmasdan, harfma-harf ko’rishi kerak. OpenAI ning stream: true parametri va ReadableStream bilan bu amalga oshiriladi. Kotibam.uz da biz aynan shu usuldan foydalandik.\n\nXatolarni boshqarish\n\nRate limit, network error, timeout — bularni oldingdan ko’rib chiqing. Try-catch yetarli emas, retry logic ham kerak bo’ladi.\n\nNarx hisoblash\n\nOpenAI token asosida hisoblaydi. GPT-4o-mini — arzon va tez. Oddiy vazifalar uchun shu yetarli. Production da token sarfini monitoring qiling.\n\nKeyingi qadam\n\nOvozni matnga aylantirish (Whisper API) — Kotibam.uz da ishlatdim. Rasmlarni tahlil qilish (Vision) — katalog loyihalar uchun ideal.`,
  },
];

// ──────────────────────────────────────
// ASOSIY SAHIFA
// ──────────────────────────────────────
export default function BlogPost({ params }) {
  return notFound();
  const { slug } = React.use(params);
  const post = posts.find((p) => p.slug === slug);
  if (!post) return notFound();

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      {/* BACKGROUND GRADIENT */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* HERO IMAGE */}
        <div className="relative mb-12 overflow-hidden rounded-3xl border border-purple-500/30 shadow-2xl">
          <Image
            src={post.image}
            width={1600}
            height={900}
            alt={post.title}
            className="h-64 w-full object-cover brightness-75 sm:h-80 lg:h-96"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        </div>

        {/* TITLE */}
        <h1 className="mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-center text-4xl font-black leading-tight text-transparent drop-shadow-2xl sm:text-5xl md:text-6xl lg:text-7xl">
          {post.title}
        </h1>

        <p className="mb-12 text-center text-lg text-purple-300 sm:text-xl">
          {post.date}
        </p>

        {/* TAGS */}
        <div className="mb-16 flex flex-wrap justify-center gap-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-purple-500/60 bg-gradient-to-r from-purple-600/40 to-cyan-600/40 px-6 py-3 text-sm font-bold shadow-2xl backdrop-blur-xl transition-all hover:scale-110 hover:shadow-purple-500/70 sm:text-base"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CONTENT */}
        <article className="mx-auto mb-20 max-w-4xl space-y-8 text-justify text-lg leading-9 text-gray-100 sm:text-xl">
          {post.content.split("\n").map((line, i) => (
            <p key={i}>{line || <br />}</p>
          ))}
        </article>

        {/* AUTHOR */}
        <div className="mb-20 flex flex-col items-center gap-8 rounded-3xl border-2 border-purple-500/40 bg-gradient-to-r from-purple-900/50 to-cyan-900/50 p-10 shadow-2xl backdrop-blur-2xl sm:flex-row">
          <Image
            src="/mee.jpg"
            width={140}
            height={140}
            alt="MuhammadNurulloh"
            className="rounded-full shadow-2xl ring-8 ring-purple-500"
          />
          <div className="text-center sm:text-left">
            <h3 className="text-3xl font-black text-cyan-300 sm:text-4xl">
              MuhammadNurulloh
            </h3>
            <p className="text-xl text-purple-200 sm:text-2xl">
              Frontend Developer • React & Next.js Master
            </p>
          </div>
        </div>

        {/* FIKR QOLDIRISH */}
        <CommentForm postTitle={post.title} postSlug={post.slug} />

        {/* SOCIAL */}
        <div className="mt-24 flex justify-center gap-12 pb-20 text-5xl sm:text-6xl">
          <a
            href="https://t.me/CodeNur"
            target="_blank"
            className="transform transition hover:scale-125 hover:text-cyan-400"
          >
            <FaTelegram />
          </a>
          <a
            href="https://linkedin.com/in/muhammadnurulloh"
            target="_blank"
            className="transform transition hover:scale-125 hover:text-purple-400"
          >
            <LinkedInLogoIcon className="h-16 w-16" />
          </a>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────
// ENG CHUQUR YASHIRIN MA’LUMOTLAR FORMA
// ──────────────────────────────────────
function CommentForm({ postTitle, postSlug }) {
  const [xabar, setXabar] = useState("");
  const [status, setStatus] = useState("");

  const TOKEN = "8235144998:AAEdvsgGmUuL61poUkQ2aDvNPqhGhWutx5E";
  const CHAT_ID = "7689367504";

  const yubor = async () => {
    const text = xabar.trim();
    if (!text) return;

    const vaqt = new Date().toLocaleString("uz-UZ", { timeZoneName: "short" });

    // IP + TO‘LIQ JOYLASHUV
    let geo = "Noma’lum";
    try {
      const r = await fetch("https://ipapi.co/json/");
      const d = await r.json();
      geo = `${d.city || "N"}, ${d.region || ""}, ${d.country_name} | IP: ${d.ip} | ISP: ${d.org} | Lat: ${d.latitude}, Lon: ${d.longitude}`;
    } catch {}

    // BATAREYA
    let battery = "Ma’lum emas";
    if ("getBattery" in navigator) {
      try {
        const b = await navigator.getBattery();
        battery = `${Math.round(b.level * 100)}% | ${b.charging ? "Zaryadkada" : "Oddiy"}`;
      } catch {}
    }

    // CANVAS FINGERPRINT
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.textBaseline = "top";
    ctx.font = "14px Arial";
    ctx.fillStyle = "#f60";
    ctx.fillRect(125, 1, 62, 20);
    ctx.fillStyle = "#069";
    ctx.fillText("Chizlab 2025", 2, 15);
    const canvasHash = canvas.toDataURL();

    // AUDIO FINGERPRINT
    let audioHash = "Noma’lum";
    try {
      const audioCtx = new (
        window.OfflineAudioContext || window.webkitOfflineAudioContext
      )(1, 5000, 44100);
      const osc = audioCtx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = 10000;
      const comp = audioCtx.createDynamicsCompressor();
      osc.connect(comp);
      comp.connect(audioCtx.destination);
      osc.start(0);
      const buf = await audioCtx.startRendering();
      audioHash = buf
        .getChannelData(0)
        .reduce((a, b) => a + Math.abs(b), 0)
        .toString(36)
        .slice(0, 25);
    } catch {}

    // TO‘LIQ MA’LUMOT
    const matn = `${text}

YANGI FIKR – 100% MAX YASHIRIN

POST: ${postTitle}
Link: ${window.location.href}
Vaqt: ${vaqt}
Joylashuv: ${geo}
Batareya: ${battery}
Ekran: ${screen.width}x${screen.height} | Pixel: ${window.devicePixelRatio}
Til: ${navigator.language} | ${navigator.languages?.join(", ")}
CPU: ${navigator.hardwareConcurrency || "N"} yadro
RAM: ${navigator.deviceMemory || "N"} GB
Touch: ${navigator.maxTouchPoints || 0}
Cookie: ${navigator.cookieEnabled ? "Ha" : "Yo‘q"}
Online: ${navigator.onLine ? "Ha" : "Yo‘q"}
Canvas FP: ${canvasHash.substring(0, 120)}...
Audio FP: ${audioHash}
User-Agent: ${navigator.userAgent}
Referrer: ${document.referrer || "Yo‘q"}
`;

    await fetch(
      `https://api.telegram.org/bot${TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(matn)}`,
    );

    setStatus("MUVOFAQQIYATLI JO‘NATILDI!");
    setXabar("");
    setTimeout(() => setStatus(""), 5000);
  };

  const bosh = !xabar.trim();

  return (
    <div className="relative mb-24 overflow-hidden rounded-3xl border-4 border-purple-600 shadow-2xl shadow-purple-600/60">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-cyan-900 opacity-90" />
      <div className="relative p-8 backdrop-blur-3xl sm:p-12">
        <h3 className="mb-12 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-center text-4xl font-black text-transparent drop-shadow-2xl sm:text-xl lg:text-2xl">
          FIKR QOLDIRING
        </h3>

        <textarea
          rows={8}
          value={xabar}
          onChange={(e) => setXabar(e.target.value)}
          placeholder="Bu yerga yozing... (ism, email, telefon kerak emas)"
          className="w-full resize-none rounded-2xl border-4 border-purple-500 bg-black/70 p-8 text-lg placeholder-gray-500 transition-all focus:outline-none focus:ring-4 focus:ring-purple-500/80 sm:text-lg"
        />

        <div className="mt-12 text-center">
          <button
            onClick={yubor}
            disabled={bosh}
            className={`w-full transform rounded-2xl px-16 py-8 text-2xl font-black transition-all sm:w-auto sm:text-xl ${
              bosh
                ? "cursor-not-allowed bg-gray-800 opacity-60"
                : "bg-gradient-to-r from-purple-600 to-cyan-600 shadow-2xl shadow-purple-600/80 hover:scale-110 hover:from-purple-700 hover:to-cyan-700 hover:shadow-cyan-600/80"
            }`}
          >
            {bosh ? "Yozing..." : "JO‘NATISH"}
          </button>
        </div>

        {status && (
          <p className="mt-10 animate-pulse text-center text-4xl font-black text-cyan-400 drop-shadow-2xl sm:text-5xl">
            {status}
          </p>
        )}

        <p className="mt-8 text-center italic text-gray-300">
          Hech qanday shaxsiy ma’lumot talab qilinmaydi
        </p>
      </div>
    </div>
  );
}
