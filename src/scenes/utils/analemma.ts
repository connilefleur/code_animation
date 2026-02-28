export type Point2D = [number, number];

export interface AnalemmaOptions {
  xScale?: number;
  yScale?: number;
  scaleX?: number;
  scaleY?: number;
  offsetY?: number;
  mirrorX?: boolean;
}

const TAU = Math.PI * 2;

// Classic analemma approximation based on equation of time + solar declination.
export function analemmaAt(
  t: number,
  options: AnalemmaOptions = {},
): Point2D {
  const xScale = options.xScale ?? options.scaleX ?? 6.9;
  const yScale = options.yScale ?? options.scaleY ?? 20.5;
  const offsetY = options.offsetY ?? 20;
  const mirrorX = options.mirrorX ?? false;

  const u = Math.max(0, Math.min(1, t));
  const day = 1 + u * 365;

  const b = ((2 * Math.PI) / 364) * (day - 81);
  const eotMinutes =
    9.87 * Math.sin(2 * b) -
    7.53 * Math.cos(b) -
    1.5 * Math.sin(b);

  const declinationDeg = 23.44 * Math.sin(((2 * Math.PI) / 365) * (day - 81));

  const x = (mirrorX ? -1 : 1) * eotMinutes * xScale;
  const y = declinationDeg * yScale + offsetY;
  return [x, y];
}

export function analemmaPoints(
  samples = 320,
  options: AnalemmaOptions = {},
): Point2D[] {
  const points: Point2D[] = [];
  for (let i = 0; i <= samples; i++) {
    points.push(analemmaAt(i / samples, options));
  }
  return points;
}

export function analemmaExtremes(points: Point2D[]) {
  let top = points[0] ?? [0, 0];
  let bottom = top;
  let left = top;
  let right = top;

  for (const point of points) {
    if (point[1] < top[1]) top = point;
    if (point[1] > bottom[1]) bottom = point;
    if (point[0] < left[0]) left = point;
    if (point[0] > right[0]) right = point;
  }

  return {top, bottom, left, right};
}

export function circlePoints(samples = 320, radius = 320): Point2D[] {
  const points: Point2D[] = [];
  for (let i = 0; i <= samples; i++) {
    const phase = (i / samples) * TAU;
    points.push([Math.cos(phase) * radius, Math.sin(phase) * radius]);
  }
  return points;
}

export function wavePoints(
  samples = 240,
  width = 1100,
  amplitude = 140,
  cycles = 2,
): Point2D[] {
  const points: Point2D[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = -width / 2 + t * width;
    const y = Math.sin(t * TAU * cycles) * amplitude;
    points.push([x, y]);
  }
  return points;
}

export function samplePoint(points: Point2D[], t: number): Point2D {
  if (points.length === 0) {
    return [0, 0];
  }

  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (points.length - 1);
  const i0 = Math.floor(scaled);
  const i1 = Math.min(points.length - 1, i0 + 1);
  const mix = scaled - i0;

  const [x0, y0] = points[i0];
  const [x1, y1] = points[i1];
  return [x0 + (x1 - x0) * mix, y0 + (y1 - y0) * mix];
}

export interface PathSampler {
  readonly totalLength: number;
  sample(t: number): Point2D;
}

export function createPathSampler(points: Point2D[]): PathSampler {
  const cumulativeLengths: number[] = [];
  let totalLength = 0;

  if (points.length > 0) {
    cumulativeLengths[0] = 0;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      totalLength += Math.hypot(x1 - x0, y1 - y0);
      cumulativeLengths[i] = totalLength;
    }
  }

  const sample = (t: number): Point2D => {
    if (points.length === 0) {
      return [0, 0];
    }

    if (points.length === 1 || totalLength === 0) {
      return points[0];
    }

    const clamped = Math.max(0, Math.min(1, t));
    const target = clamped * totalLength;
    let index = 1;

    while (index < cumulativeLengths.length && cumulativeLengths[index] < target) {
      index++;
    }

    if (index >= points.length) {
      return points[points.length - 1];
    }

    const startLength = cumulativeLengths[index - 1];
    const endLength = cumulativeLengths[index];
    const segmentLength = endLength - startLength;
    const local = segmentLength === 0 ? 0 : (target - startLength) / segmentLength;

    const [x0, y0] = points[index - 1];
    const [x1, y1] = points[index];
    return [x0 + (x1 - x0) * local, y0 + (y1 - y0) * local];
  };

  return {
    totalLength,
    sample,
  };
}
