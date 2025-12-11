export interface Velocity {
  x: number;
  y: number;
}

export interface FloatingItem {
  id: string;
  type: 'image' | 'text' | 'code';
  content: string;
  initialX: number;
  initialY: number;
  width: number;
  height: number;
  mass: number;
}

export interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isDragging: boolean;
}