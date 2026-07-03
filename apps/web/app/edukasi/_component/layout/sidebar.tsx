"use client";
import { logout } from "@/auth";
import { BrandIcon } from "@repo/ui/components/icons";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

const navItems: {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}[] = [];

export function Sidebar() {
  const currentPathName = usePathname();
  const router = useRouter();
  return (
    <aside className="w-14 flex flex-col items-center py-3 gap-1 border-r border-grey-100 bg-white shrink-0">
      <div className="w-9 h-9 rounded-xl bg-secondary-default flex items-center justify-center mb-4">
        <BrandIcon className="size-9" />
      </div>

      {navItems.map((item) => (
        <Link
          href={{ pathname: item.path }}
          key={item.id}
          title={item.label}
          className={twMerge(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer",
            currentPathName === item.path
              ? "bg-tertiary-default text-white"
              : "text-grey-400 hover:bg-white hover:text-tertiary-default",
          )}
        >
          {item.icon}
        </Link>
      ))}
      <div className="flex-1" />
      <div className="w-9 h-9 rounded-full bg-tertiary-default flex items-center justify-center mb-2">
        <svg
          className="w-5 h-5 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <button
        className="w-9 h-9 rounded-xl flex items-center justify-center text-grey-400 hover:text-alert-negative hover:bg-alert-negative-light transition-all cursor-pointer"
        onClick={async () => {
          await logout();
          router.replace("/");
        }}
        title="Logout"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
          />
        </svg>
      </button>
    </aside>
  );
}
