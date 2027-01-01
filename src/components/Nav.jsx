import GuardMark from "./GuardMark";

const LINKS = [
  { label: "Home", group: "home", href: "#cover" },
  { the: true, label: "Pen", group: "pen", href: "#academics" },
  { the: true, label: "Sword", group: "sword", href: "#varsity" },
  { label: "Contact", group: "contact", href: "#contact" },
];

const BAR_THEME = {
  split: "nav-split text-mun-ink",
  mun: "bg-mun text-mun-ink",
  mu: "bg-mu text-mu-ink",
  guard: "bg-guard text-mun-ink",
};

export default function Nav({ name, theme, activeGroup }) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-6 transition-colors duration-300 md:px-10 ${BAR_THEME[theme]}`}
    >
      <a href="#cover" className="font-heading whitespace-nowrap font-medium md:text-lg">
        {name}
      </a>
      <nav
        aria-label="Main"
        className={`flex gap-4 text-sm min-[380px]:gap-5 md:gap-10 ${theme === "split" ? "md:text-mu-ink" : ""}`}
      >
        {LINKS.map((link) => {
          const active = activeGroup === link.group;
          return (
            <a
              key={link.group}
              href={link.href}
              aria-current={active ? "true" : undefined}
              className={`relative whitespace-nowrap py-3 transition-opacity duration-150 ${
                active ? "font-medium" : "opacity-75 hover:opacity-100"
              }`}
            >
              {active && (
                <GuardMark
                  className={`absolute -left-3 top-1/2 size-2 -translate-y-1/2 md:-left-4 md:size-2.5 ${
                    theme === "guard" ? "text-mun-ink" : "text-guard"
                  }`}
                />
              )}
              {link.the && <span className="max-md:sr-only">The </span>}
              {link.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
