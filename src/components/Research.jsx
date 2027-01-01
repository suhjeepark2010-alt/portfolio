import ListSection from "./ListSection";
import { research } from "../data/content";

export default function Research() {
  return (
    <ListSection
      id="research"
      theme="mun"
      group="pen"
      title="Research & Publications"
      entries={research}
    />
  );
}
