"use client";

import React, { useEffect } from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface NumberProps {
  mv: MotionValue<number>;
  number: number;
  height: number;
}

function NumberCell({ mv, number, height }: NumberProps) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) {
      memo -= 10 * height;
    }
    return memo;
  });

  return (
    <motion.span
      style={{ y }}
      className="absolute inset-0 flex items-center justify-center select-none"
    >
      {number}
    </motion.span>
  );
}

interface DigitProps {
  place: number;
  value: number;
  height: number;
  digitStyle?: React.CSSProperties;
}

function Digit({ place, value, height, digitStyle }: DigitProps) {
  const valueRoundedToPlace = Math.floor(value / place);
  const animatedValue = useSpring(valueRoundedToPlace, {
    stiffness: 110,
    damping: 20,
    mass: 0.8,
  });

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div
      style={{ height, ...digitStyle }}
      className="relative w-[1ch] tabular-nums overflow-hidden"
    >
      {Array.from({ length: 10 }, (_, i) => (
        <NumberCell key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </div>
  );
}

export interface CounterProps {
  value: number;
  fontSize?: number;
  padding?: number;
  places?: number[];
  gap?: number;
  borderRadius?: number;
  horizontalPadding?: number;
  textColor?: string;
  fontWeight?: React.CSSProperties["fontWeight"];
  containerStyle?: React.CSSProperties;
  counterStyle?: React.CSSProperties;
  digitStyle?: React.CSSProperties;
  gradientHeight?: number;
  gradientFrom?: string;
  gradientTo?: string;
}

export default function Counter({
  value,
  fontSize = 40,
  padding = 8,
  places = [10, 1],
  gap = 4,
  borderRadius = 12,
  horizontalPadding = 10,
  textColor = "#ffffff",
  fontWeight = 900,
  containerStyle,
  counterStyle,
  digitStyle,
  gradientHeight = 14,
  gradientFrom = "rgba(7, 20, 46, 0.95)",
  gradientTo = "transparent",
}: CounterProps) {
  const height = fontSize + padding;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        ...containerStyle,
      }}
    >
      <div
        style={{
          fontSize,
          display: "flex",
          gap,
          overflow: "hidden",
          borderRadius,
          paddingLeft: horizontalPadding,
          paddingRight: horizontalPadding,
          lineHeight: 1,
          color: textColor,
          fontWeight,
          ...counterStyle,
        }}
      >
        {places.map((place) => (
          <Digit
            key={place}
            place={place}
            value={value}
            height={height}
            digitStyle={digitStyle}
          />
        ))}
      </div>

      {/* Top & bottom odometer fade gradients */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
        <div
          style={{
            height: gradientHeight,
            background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})`,
          }}
        />
        <div
          style={{
            height: gradientHeight,
            background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})`,
          }}
        />
      </div>
    </div>
  );
}
