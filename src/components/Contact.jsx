import { profile, contact } from "../data/content";

export default function Contact() {
  return (
    <section
      id="contact"
      data-theme="guard"
      data-group="contact"
      className="flex min-h-svh flex-col justify-between bg-guard px-6 pt-32 pb-8 text-mun-ink md:px-10"
    >
      <div>
        <h2 className="text-5xl leading-none tracking-[-0.03em] md:text-7xl">{profile.name}</h2>
        <p className="mt-4 text-lg">{profile.tagline}</p>
        {/* Each link shows up once it is filled in in content.js */}
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg font-medium">
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="underline decoration-2 underline-offset-6 transition-opacity duration-150 hover:opacity-70">
              {contact.email}
            </a>
          )}
          {contact.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-2 underline-offset-6 transition-opacity duration-150 hover:opacity-70"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>

      <p>
        <span lang="ko" className="kr block text-3xl md:text-4xl">
          文武兼備
        </span>
        <span className="mt-2 block text-sm">Skilled with both pen and sword</span>
      </p>
    </section>
  );
}
