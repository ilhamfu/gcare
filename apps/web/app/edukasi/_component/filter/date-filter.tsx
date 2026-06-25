import { CalendarIcon } from "@repo/ui/components/icons";
import { DateInput } from "@repo/ui/components/input/date/index";
import dayjs from "dayjs";
import { useRouter, useSearchParams } from "next/navigation";

export default function DateFilter() {
  const searchParam = useSearchParams();
  const router = useRouter();

  const dateFrom = searchParam.get("date_from") ?? dayjs().format("YYYY-MM-DD");
  const dateTo = searchParam.get("date_to") ?? dayjs().format("YYYY-MM-DD");

  return (
    <>
      <DateInput
        onValueChange={(val) => {
          const sp = new URLSearchParams(searchParam);
          sp.set("date_from", val);
          router.replace("/edukasi?" + sp.toString());
        }}
        defaultValue={dateFrom}
        max={dateTo}
        className="w-44"
        variant={"sm"}
        icon={<CalendarIcon />}
      />
      <DateInput
        defaultValue={dateTo}
        min={dateFrom}
        onValueChange={(val) => {
          const sp = new URLSearchParams(searchParam);
          sp.set("date_to", val);
          router.replace("/edukasi?" + sp.toString());
        }}
        className="w-44"
        variant={"sm"}
        icon={<CalendarIcon />}
      />
    </>
  );
}
