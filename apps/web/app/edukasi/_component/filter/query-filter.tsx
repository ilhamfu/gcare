import { Input } from "@repo/ui";
import { SearchIcon } from "@repo/ui/components/icons";
import { useRouter, useSearchParams } from "next/navigation";

export default function QueryFilter() {
  const searchParam = useSearchParams();
  const router = useRouter();

  return (
    <Input
      variant="sm"
      className="w-72"
      defaultValue={searchParam.get("q") ?? ""}
      onChange={(e) => {
        const sp = new URLSearchParams(searchParam);
        if (e.currentTarget.value !== "") {
          sp.set("q", e.currentTarget.value);
        } else {
          sp.delete("q");
        }
        router.replace(`/edukasi?${sp.toString()}`);
      }}
      icon={<SearchIcon />}
    />
  );
}
