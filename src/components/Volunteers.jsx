import ListSection from "./ListSection";
import { volunteers } from "../data/content";

export default function Volunteers() {
  return (
    <ListSection
      id="volunteers"
      theme="mu"
      group="sword"
      title="Volunteers"
      entries={volunteers}
    />
  );
}
