import ListSection from "./ListSection";
import { activities } from "../data/content";

export default function Activities() {
  return (
    <ListSection
      id="activities"
      theme="mu"
      group="sword"
      title="Activities"
      entries={activities}
    />
  );
}
