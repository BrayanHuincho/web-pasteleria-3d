import { isMobileViewport } from '../lib/dom';

export interface CakePose {
  x: number;
  y: number;
  scale: number;
  tilt: number;
  turn: number;
  explode: number;
  macarons: number;
  intro: number;
}

export const createStageState = () => {
  const mobile = isMobileViewport();
  const pose: CakePose = {
    x: mobile ? 0 : 2.6, y: mobile ? 2.1 : -0.3, scale: mobile ? 0.52 : 1,
    tilt: 0.28, turn: 0, explode: 0, macarons: 1, intro: 0,
  };
  return { pose, mobile, onScreen: true };
};

export type Stage = ReturnType<typeof createStageState>;
