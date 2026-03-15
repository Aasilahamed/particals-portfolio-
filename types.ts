
export interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  force: number;
  angle: number;
  distance: number;
  friction: number;
  ease: number;
}

export interface MouseState {
  x: number;
  y: number;
  radius: number;
}

export interface LenisInstance {
  raf: (time: number) => void;
  resize: () => void;
  start: () => void;
  stop: () => void;
  scrollTo: (target: any, options?: any) => void;
  on: (event: string, callback: (args: any) => void) => void;
  limit: number;
  scroll: number;
  velocity: number;
  direction: number;
  isScrolling: boolean;
  isStopped: boolean;
  destroy: () => void;
}

export interface AppState {
  name: string;
  isGenerating: boolean;
  themeColor: string;
}
