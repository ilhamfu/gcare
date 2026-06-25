"use client";
import { getKhanzaLocation } from "@/dal/get-khanza-location";
import QueryFilter from "./query-filter";
import LocationFilter from "./location-filter";
import { DateInput } from "@repo/ui/components/input/date";
import DateFilter from "./date-filter";
import { Suspense } from "react";

export default function EducationPageFilter({
  kz_location,
}: {
  kz_location: ReturnType<typeof getKhanzaLocation>;
}) {
  return (
    <div className="flex gap-x-2 px-2">
      <QueryFilter />
      <Suspense>
        <LocationFilter kz_location={kz_location} />
      </Suspense>
      <DateFilter />
    </div>
  );
}
