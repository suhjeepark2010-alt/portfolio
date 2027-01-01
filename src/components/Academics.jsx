import Section from "./Section";
import { academics } from "../data/content";

export default function Academics() {
  return (
    <Section
      id="academics"
      theme="mun"
      group="pen"
      title={academics.school}
      aside={
        <div className="mt-6 space-y-1 text-mun-ink-soft">
          <p>{academics.grades}</p>
          <p>{academics.dates}</p>
          <p>{academics.address}</p>
        </div>
      }
    >
      <h3 className="max-w-md text-xl leading-snug">{academics.description}</h3>
      <ul className="mt-6">
        {academics.courses.map((course) => (
          <li key={course} className="rule-row py-3">
            {course}
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-xl leading-snug">SAT</h3>
      <p className="mt-2 tabular-nums">{academics.sat}</p>
    </Section>
  );
}
