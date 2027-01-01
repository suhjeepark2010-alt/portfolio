import Section from "./Section";
import { aboutMe } from "../data/content";

export default function AboutMe() {
  const [first, ...rest] = aboutMe.paragraphs;

  return (
    <Section
      id="about"
      theme="mun"
      group="home"
      title={aboutMe.title}
      aside={
        <figure className="mt-12 max-w-sm">
          <blockquote className="font-heading text-2xl leading-snug font-medium">
            {aboutMe.quote}
          </blockquote>
          <figcaption className="mt-3 text-sm text-mun-ink-soft">{aboutMe.quoteContext}</figcaption>
        </figure>
      }
    >
      <div className="max-w-[65ch] space-y-6 text-lg leading-relaxed">
        <p className="font-heading text-2xl leading-snug">{first}</p>
        {rest.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
