import Link from "next/link";

export const metadata = {
  title: "MuhammadNurulloh haqida",
  description:
    "MuhammadNurulloh haqida barcha ma'lumotlarni bu yerdan topishingiz mumkin. codenur.vercel.app",
};

const skills = {
  Frontend: ["React.js", "Next.js", "Flutter", "TypeScript", "Redux"],
  Backend: ["Node.js", "Nest.js", "PostgreSQL"],
  "AI & Integration": [
    "OpenAI API",
    "Prompt Engineering",
    "AI-powered products",
  ],
  Boshqa: ["Git", "REST API", "App Store", "Play Market"],
};

const education = [
  {
    institution: "Najot Ta'lim",
    direction: "Frontend dasturlash",
    years: "2024–2025",
  },
  {
    institution: "Web Brain Akademiyasi",
    direction: "Zero to Expert",
    years: "2025–2026",
  },
  {
    institution: "5-Million Prompter",
    direction: "Prompt Engineering",
    years: "2026",
  },
];

export default function MePage() {
  return (
    <div className="py-10">
      <div className="container max-w-screen-sm mx-auto px-5">
        {/* Hero */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">MuhammadNurulloh</h1>
          <div className="flex gap-2 mb-4">
            <span className="badge-blue">Frontend Developer</span>
            <span className="badge-gray">AI Engineer</span>
          </div>
        </div>

        {/* Asosiy matn */}
        <p className="mb-1 animate-slide-top">Assalomu alaykum. Ismim MuhammadNurulloh.</p>
        <p className="animate-slide-top delay-300 mb-1">
          Frontend dasturchi va AI muhandisiman. 2024-yildan buyon real
          loyihalar qurmoqdaman — faqat kod yozish emas, muammoni topib, AI
          bilan yechim ishlab chiqarish.
        </p>
        <p className="animate-slide-top delay-600 mb-6">
          Hozirda Zamon Digital Tech&apos;da Bosh Dasturchi va AI Mutaxassis
          sifatida ishlayapman. Kotibam.uz loyihasida ovoz orqali lead
          qo&apos;shish va ROP AI tizimini qurdim.
        </p>

        {/* Tajriba */}
        <section className="mb-8">
          <h2 className="font-bold text-2xl mb-4">Tajriba</h2>
          <div className="border-l-2 border-zinc-300 pl-4">
            <div className="flex items-center justify-between flex-wrap gap-1 mb-1">
              <span className="font-semibold">Zamon Digital Tech</span>
              <span className="text-sm text-zinc-500">2026 – hozir</span>
            </div>
            <div className="text-zinc-700 dark:text-zinc-300 mb-1">
              Bosh Dasturchi &amp; AI Mutaxassis
            </div>
            <p className="text-sm text-zinc-500">
              Kompaniyaning asosiy loyihalarida bosh dasturchi va sun&apos;iy
              intellekt mutaxassisi.
            </p>
          </div>
        </section>

        {/* Ta'lim */}
        <section className="mb-8">
          <h2 className="font-bold text-2xl mb-4">Ta&apos;lim</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="border-l-2 border-zinc-300 pl-4"
              >
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <span className="font-semibold">{edu.institution}</span>
                  <span className="text-sm text-zinc-500">{edu.years}</span>
                </div>
                <div className="text-sm text-zinc-500">{edu.direction}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h2 className="font-bold text-2xl mb-4">Ko&apos;nikmalar</h2>
          <div className="space-y-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <p className="text-sm font-semibold text-zinc-500 mb-2">
                  {group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono bg-zinc-800 text-zinc-200 px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-zinc-500">
          Loyihalarim bilan{" "}
          <Link className="underline" href="/projects">
            bu yerdan
          </Link>{" "}
          tanishishingiz mumkin.
        </p>
      </div>
    </div>
  );
}
