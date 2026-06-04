export default function ProjectCard({ name, url, desc, tags, badge }) {
  return (
    <div className="p-5 border border-zinc-200 dark:border-zinc-800 rounded-lg mb-4">
      <div className="flex items-center gap-2 mb-1">
        <h2 className="font-bold text-lg">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-700 inline-flex items-center gap-1"
            >
              {name}
              <span className="text-base">↗</span>
            </a>
          ) : (
            name
          )}
        </h2>
        {badge && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-700">
            {badge}
          </span>
        )}
      </div>
      <p className="text-base text-zinc-600 dark:text-zinc-400 mb-3">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono bg-zinc-800 text-zinc-200 px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
