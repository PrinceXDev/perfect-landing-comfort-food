export interface Spring {
  value: number;
  velocity: number;
  target: number;
}

export function createSpring(initial = 0): Spring {
  return { value: initial, velocity: 0, target: initial };
}

const STIFFNESS = 210;
const DAMPING = 20;

export function stepSpring(spring: Spring, dt: number): void {
  const displacement = spring.value - spring.target;
  const springForce = -STIFFNESS * displacement;
  const dampingForce = -DAMPING * spring.velocity;
  const acceleration = springForce + dampingForce;

  spring.velocity += acceleration * dt;
  spring.value += spring.velocity * dt;
}

export function isSpringSettled(spring: Spring): boolean {
  return Math.abs(spring.value - spring.target) < 0.01 && Math.abs(spring.velocity) < 0.01;
}
