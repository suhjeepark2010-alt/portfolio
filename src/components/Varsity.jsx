import Section from "./Section";
import { varsity } from "../data/content";

export default function Varsity() {
  return (
    <Section
      id="varsity"
      theme="mu"
      group="sword"
      title={varsity.title}
      aside={
        <div className="mt-6 space-y-1 text-mu-ink-soft">
          <p>{varsity.role}</p>
          <p>{varsity.dates}</p>
        </div>
      }
    >
      <ul>
        {varsity.results.map((r) => (
          <li key={r.event} className="rule-row py-10 first:pt-0">
            <p className="font-heading text-5xl leading-none font-medium tracking-[-0.03em] md:text-7xl">
              {r.result}
            </p>
            <p className="mt-4 flex justify-between gap-6 text-mu-ink-soft">
              <span>{r.event}</span>
              <span className="tabular-nums">{r.year}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
