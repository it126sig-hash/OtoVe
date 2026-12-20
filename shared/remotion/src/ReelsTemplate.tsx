import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type ReelsTemplateProps = {
  title: string;
  subtitle: string;
  backgroundColor: string;
  accentColor: string;
};

export const ReelsTemplate: React.FC<ReelsTemplateProps> = ({
  title,
  subtitle,
  backgroundColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const subtitleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(entrance, [0, 1], [60, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 96px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: 120,
          height: 10,
          borderRadius: 999,
          backgroundColor: accentColor,
          marginBottom: 40,
          transform: `scaleX(${entrance})`,
        }}
      />
      <h1
        style={{
          color: "#f8fafc",
          fontSize: 88,
          fontWeight: 800,
          textAlign: "center",
          lineHeight: 1.1,
          margin: 0,
          opacity: entrance,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: "#cbd5e1",
          fontSize: 44,
          fontWeight: 500,
          textAlign: "center",
          lineHeight: 1.35,
          marginTop: 32,
          marginBottom: 0,
          opacity: subtitleOpacity,
        }}
      >
        {subtitle}
      </p>
    </AbsoluteFill>
  );
};
