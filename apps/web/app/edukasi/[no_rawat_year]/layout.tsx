import type { Metadata } from "next";
import { BaseLayout } from "@/components/layout";
import { ConfirmDialogProvider } from "@repo/ui/components/global/confirmation-dialog";

export const metadata: Metadata = {
  title: "G-Care",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfirmDialogProvider>
      <BaseLayout>{children}</BaseLayout>
    </ConfirmDialogProvider>
  );
}
