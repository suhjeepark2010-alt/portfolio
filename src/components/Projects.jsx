import ListSection from "./ListSection";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <ListSection
      id="projects"
      theme="mun"
      group="pen"
      title="Projects"
      entries={projects}
    />
  );
}
