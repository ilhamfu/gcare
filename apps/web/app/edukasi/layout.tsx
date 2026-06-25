import { BaseLayout } from "@/components/layout";
import { ConfirmDialogProvider } from "@repo/ui/components/global/confirmation-dialog";
import { Metadata } from "next";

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
