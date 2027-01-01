import Section from "./Section";

export default function ListSection({ id, theme, group, title, entries }) {
  const soft = theme === "mu" ? "text-mu-ink-soft" : "text-mun-ink-soft";

  return (
    <Section id={id} theme={theme} group={group} title={title}>
      {entries.map((entry) => (
        <article key={entry.title} className="rule-row py-10 first:pt-0 last:pb-0">
          <h3 className="text-xl leading-snug md:text-2xl">
            {entry.title}
          </h3>
          <p className={`mt-2 flex flex-wrap gap-x-4 text-sm tabular-nums ${soft}`}>
            {entry.role && <span>{entry.role}</span>}
            <span>{entry.dates}</span>
          </p>
          <div className="mt-4 max-w-[65ch] space-y-3 leading-relaxed">
            {entry.bullets.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          {entry.link && (
            <a
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-5 inline-block font-medium"
            >
              {entry.linkLabel}
              <span className="sr-only">: {entry.title}</span>
            </a>
          )}
        </article>
      ))}
    </Section>
  );
}
