import { Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";

export default function TitledText({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <View>
      <Text>{title}</Text>
      <Text>{children}</Text>
    </View>
  );
}
