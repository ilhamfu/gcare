import { getKhanzaLocation } from "@/dal/get-khanza-location";
import { SelectGroup } from "@repo/ui/components/input/select-group";
import { useRouter, useSearchParams } from "next/navigation";
import { use } from "react";

export default function LocationFilter({
  kz_location,
}: {
  kz_location: ReturnType<typeof getKhanzaLocation>;
}) {
  const searchParam = useSearchParams();
  const router = useRouter();
  const defaultValue = searchParam.get("lokasi") ?? null;

  const item = use(kz_location);
  return (
    <SelectGroup
      variant="sm"
      className="w-56"
      value={defaultValue}
      nullable
      onValueChange={(item) => {
        const sp = new URLSearchParams(searchParam);

        if (item) {
          sp.set("lokasi", item);
        } else {
          sp.delete("lokasi");
        }
        router.replace(`/edukasi?${sp.toString()}`);
      }}
      items={item}
    />
  );
}
