export type RingGeometry = {
  radius: number;
  circumference: number;
  dashOffset: number;
  percent: number;
};

export function ringGeometry(value: number, size: number, thickness: number): RingGeometry {
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  const radius = Math.max(0, (size - thickness) / 2);
  const circumference = 2 * Math.PI * radius;
  return { radius, circumference, dashOffset: circumference * (1 - percent / 100), percent };
}
