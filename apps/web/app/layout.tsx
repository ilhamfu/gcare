import "@repo/ui/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { cn } from "@repo/ui/utils/cn";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "G-Care",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={cn(geist.className)}>{children}</body>
    </html>
  );
}
