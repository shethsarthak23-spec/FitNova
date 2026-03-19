import React from "react";
import { Text, TextStyle } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from "react-native-svg";

interface Props {
  text: string;
  style?: TextStyle;
  colors?: [string, string];
}

export function GradientText({ text, style, colors = ["#00E5FF", "#7B61FF"] }: Props) {
  const fontSize = (style?.fontSize as number) || 16;
  const fontWeight = (style?.fontWeight as string) || "bold";
  const width = text.length * fontSize * 0.6 + 20;
  const height = fontSize * 1.5;

  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={colors[0]} />
          <Stop offset="1" stopColor={colors[1]} />
        </LinearGradient>
      </Defs>
      <SvgText
        fill="url(#grad)"
        fontSize={fontSize}
        fontWeight={fontWeight}
        x={0}
        y={height * 0.8}
        fontFamily="Inter_700Bold"
      >
        {text}
      </SvgText>
    </Svg>
  );
}
