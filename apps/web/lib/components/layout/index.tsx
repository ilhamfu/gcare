"use client";
import { ReactNode } from "react";
import { Sidebar } from "./sidebar";

function Header({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
}) {
  return (
    <header className="bg-white border-b border-grey-100 px-8 py-3.5 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-secondary-default flex items-center justify-center">
          {icon}
        </div>
        <span className="text-lg font-bold text-tertiary-default">{title}</span>
        <span className="px-2.5 py-0.5 bg-secondary-light text-secondary-dark text-xs font-semibold rounded-full">
          {subtitle}
        </span>
      </div>
    </header>
  );
}

export function BaseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white-50 flex w-dvw h-dvh overflow-hidden isolate">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          title="Edukasi"
          subtitle="Super Admin"
          icon={
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342"
              />
            </svg>
          }
        />

        {children}
      </div>
    </div>
  );
}
