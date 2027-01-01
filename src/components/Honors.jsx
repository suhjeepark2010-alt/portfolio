import Section from "./Section";
import { honors } from "../data/content";

export default function Honors() {
  return (
    <Section id="honors" theme="mun" group="pen" title="Honors and Recognition">
      <ul>
        {honors.map((h) => (
          <li
            key={h.title}
            className="rule-row grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 first:pt-0"
          >
            <span className="font-heading text-lg leading-snug font-medium">{h.title}</span>
            <span className="leading-7 tabular-nums">{h.dates}</span>
            {h.note && <span className="text-mun-ink-soft">{h.note}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
