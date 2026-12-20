import React from "react";
import { Composition } from "remotion";
import { ReelsTemplate, type ReelsTemplateProps } from "./ReelsTemplate";

const defaultProps: ReelsTemplateProps = {
  title: "Judul Reels",
  subtitle: "Engine Remotion siap dipakai",
  backgroundColor: "#0f172a",
  accentColor: "#38bdf8",
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ReelsTemplate"
      component={ReelsTemplate}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps}
    />
  );
};
