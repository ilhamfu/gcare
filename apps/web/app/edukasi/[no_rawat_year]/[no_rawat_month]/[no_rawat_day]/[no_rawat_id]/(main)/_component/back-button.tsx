"use client";

import { BackIcon } from "@repo/ui/components/icons/back";

export const BackButton = () => {
  return (
    <button
      className="w-6 h-6 rounded-full border-2 border-tertiary-default flex items-center justify-center hover:bg-tertiary-light cursor-pointer transition-all"
      onClick={() => history.back()}
    >
      <BackIcon className="w-3 h-3 text-tertiary-default" />
    </button>
  );
};
