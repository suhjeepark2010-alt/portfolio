import ListSection from "./ListSection";
import { certification } from "../data/content";

export default function Certification() {
  return (
    <ListSection
      id="certification"
      theme="mun"
      group="pen"
      title="Certification"
      entries={certification}
    />
  );
}
