const featured = {
  num: "01",
  name: "Kotibam.uz",
  url: "https://www.kotibam.uz",
  desc: "Oddiy CRM emas — ovoz orqali lead qo'shish va ROP AI: sotuv operatorining real natijalariga qarab leadlarni avtomatik taqsimlash. Sotuv tahlili AI yordamida. App Store & Play Market.",
  tags: ["Flutter", "Next.js", "Node.js", "OpenAI API", "PostgreSQL"],
  badge: "AI",
};

const projects = [
  {
    num: "02",
    name: "Jahonbozori.uz",
    url: "https://www.jahonbozori.uz",
    desc: "33.3 gektarlik xalqaro savdo markazi platformasi. Sotuv, hisobot va logistika modullari.",
    tags: ["React.js", "Nest.js", "Node.js", "PostgreSQL"],
    span: 2,
  },
  {
    num: "03",
    name: "Kasaba Ta'lim",
    desc: "Kasaba uyushmalari uchun o'quv platformasi. Kurslar, testlar va progress kuzatuv.",
    tags: ["React.js", "Flutter", "Nest.js", "PostgreSQL"],
    span: 1,
  },
  {
    num: "04",
    name: "My Santex",
    desc: "Santexnika do'konlari tarmog'i uchun mahsulot katalogi, ombor va sotuv boshqaruvi.",
    tags: ["React.js", "Redux", "Node.js", "PostgreSQL"],
    span: 1,
  },
  {
    num: "05",
    name: "Kork Factory",
    url: "https://kork.uz/",
    desc: "Mahalliy korxonalar va firmalar uchun ish kiyimlari assortimentini taqdim etuvchi platforma.",
    tags: ["React.js", "Next.js"],
    span: 2,
  },
];

function Tag({ label }) {
  return (
    <span className="text-xs font-mono bg-zinc-800 text-zinc-300 px-2 py-1 rounded">
      {label}
    </span>
  );
}

export default function Loyhalar() {
  return (
    <div className="max-w-screen-lg mx-auto px-5 py-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-10 border-b border-zinc-200 pb-6">
        <div>
          <p className="text-xs font-mono text-zinc-400 mb-1 uppercase tracking-widest">
            Portfolio
          </p>
          <h1 className="text-4xl font-bold">Loyihalarim</h1>
        </div>
        <span className="text-sm text-zinc-400 font-mono mb-1">
          {projects.length + 1} ta loyiha
        </span>
      </div>

      {/* Featured card */}
      <a
        href={featured.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block bg-zinc-950 border border-zinc-800 rounded-2xl p-8 mb-4 hover:border-amber-500/60 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5"
      >
        <div className="flex items-start justify-between mb-6">
          <span className="text-xs font-mono text-zinc-600">{featured.num}</span>
          <span className="text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full">
            ✦ AI Project
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 className="text-3xl font-bold text-white leading-tight">
            {featured.name}
          </h2>
          <span className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-2xl mt-1">
            ↗
          </span>
        </div>
        <p className="text-zinc-400 text-base mb-6 max-w-2xl leading-relaxed">
          {featured.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {featured.tags.map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </a>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((p) => {
          const inner = (
            <div
              className={`group bg-zinc-950 border border-zinc-800 rounded-2xl p-6 h-full hover:border-zinc-600 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-lg flex flex-col justify-between gap-4 ${
                p.span === 2 ? "md:col-span-2" : "md:col-span-1"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-mono text-zinc-700">{p.num}</span>
                  {p.url && (
                    <span className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-lg">
                      ↗
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-white mb-2">{p.name}</h2>
                <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t} label={t} />
                ))}
              </div>
            </div>
          );

          if (p.url) {
            return (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={p.span === 2 ? "md:col-span-2" : "md:col-span-1"}
              >
                <div className="group bg-zinc-950 border border-zinc-800 rounded-2xl p-6 h-full hover:border-zinc-600 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-lg flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-xs font-mono text-zinc-700">{p.num}</span>
                      <span className="text-zinc-700 group-hover:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-lg">
                        ↗
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-2">{p.name}</h2>
                    <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t} label={t} />
                    ))}
                  </div>
                </div>
              </a>
            );
          }

          return (
            <div
              key={p.name}
              className={`${
                p.span === 2 ? "md:col-span-2" : "md:col-span-1"
              } bg-zinc-950 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-4`}
            >
              <div>
                <span className="text-xs font-mono text-zinc-700 block mb-4">
                  {p.num}
                </span>
                <h2 className="text-xl font-bold text-white mb-2">{p.name}</h2>
                <p className="text-zinc-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t} label={t} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
