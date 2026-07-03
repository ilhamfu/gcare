import { Svg, Line } from "@react-pdf/renderer";
import type { ComponentPropsWithoutRef } from "react";

type HorizontalLineProps = {
  thickness?: number;
  color?: string;
  width?: number | string;
  style?: ComponentPropsWithoutRef<typeof Svg>["style"];
};

export default function HorizontalLine({
  thickness = 1,
  color = "#000",
  width = "100%",
  style,
}: HorizontalLineProps) {
  return (
    <Svg
      width={width}
      height={thickness}
      viewBox={`0 0 100 ${thickness}`}
      preserveAspectRatio="none"
      style={style}
    >
      <Line
        x1="0"
        y1={thickness / 2}
        x2="100"
        y2={thickness / 2}
        stroke={color}
        strokeWidth={thickness}
      />
    </Svg>
  );
}
