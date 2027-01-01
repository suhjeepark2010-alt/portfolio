const THEME_CLASSES = {
  mun: "bg-mun text-mun-ink",
  mu: "bg-mu text-mu-ink",
  guard: "bg-guard text-mun-ink",
};

// One full screen at least. The title and its details hold the left column
// and stay in view while the right column scrolls.
export default function Section({ id, theme = "mun", group, title, aside, children }) {
  return (
    <section
      id={id}
      data-theme={theme}
      data-group={group}
      className={`${THEME_CLASSES[theme]} min-h-svh px-6 py-20 md:px-10 md:py-32`}
    >
      <div className="grid max-w-[1360px] gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <header className="self-start lg:sticky lg:top-32">
          <h2 className="text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">{title}</h2>
          {aside}
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}
