import React from "react";
import { Composition } from "remotion";
import { MontgomeryShort, MONTGOMERY_FRAMES } from "./videos/montgomery/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="MontgomeryShort" component={MontgomeryShort} durationInFrames={MONTGOMERY_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
