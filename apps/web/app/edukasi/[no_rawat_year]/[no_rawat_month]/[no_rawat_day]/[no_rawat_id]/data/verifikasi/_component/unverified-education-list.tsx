import { use } from "react";
import EducationItem from "./education-item";
import { getUnverifiedEducationFromEncounterCode } from "@/dal/get-education-from-encounter-code";

export default function UnverifiedEducationList({
  items: itemsPromise,
}: {
  items: ReturnType<typeof getUnverifiedEducationFromEncounterCode>;
}) {
  const items = use(itemsPromise);
  return (
    <div className="flex flex-col gap-y-2 flex-1">
      {items.map((item) => {
        return <EducationItem key={item.id} education={item} />;
      })}
    </div>
  );
}
