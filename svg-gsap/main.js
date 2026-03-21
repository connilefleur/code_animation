import {gsap} from 'gsap';

const heroMark = document.querySelector('#heroMark');
const glowMark = document.querySelector('#glowMark');
const traceMark = document.querySelector('#traceMark');
const sunOrb = document.querySelector('#sunOrb');

const TOTAL_SAMPLES = 480;
const TRACE_WINDOW = 0.18;

function analemmaAt(t) {
  const day = 1 + Math.max(0, Math.min(1, t)) * 365;
  const b = ((2 * Math.PI) / 364) * (day - 81);
  const eotMinutes = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const declinationDeg = 23.44 * Math.sin(((2 * Math.PI) / 365) * (day - 81));

  return {
    x: eotMinutes * 11.8,
    y: declinationDeg * 22.6 + 86,
  };
}

function analemmaPoints(samples = TOTAL_SAMPLES) {
  return Array.from({length: samples + 1}, (_, index) => analemmaAt(index / samples));
}

function catmullRomPath(points, closed = false) {
  if (!points.length) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const path = [`M ${points[0].x} ${points[0].y}`];
  const extended = closed
    ? [points.at(-2), ...points, points[1], points[2]]
    : [points[0], ...points, points.at(-1)];

  for (let i = 1; i < extended.length - 2; i += 1) {
    const p0 = extended[i - 1];
    const p1 = extended[i];
    const p2 = extended[i + 1];
    const p3 = extended[i + 2];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
  }

  if (closed) path.push('Z');
  return path.join(' ');
}

function buildSampler(points) {
  const lengths = [0];
  let totalLength = 0;

  for (let index = 1; index < points.length; index += 1) {
    const dx = points[index].x - points[index - 1].x;
    const dy = points[index].y - points[index - 1].y;
    totalLength += Math.hypot(dx, dy);
    lengths.push(totalLength);
  }

  return {
    sample(t) {
      if (!points.length) return {x: 0, y: 0};

      const target = Math.max(0, Math.min(1, t)) * totalLength;
      let index = 1;
      while (index < lengths.length && lengths[index] < target) index += 1;
      if (index >= points.length) return points.at(-1);

      const startLength = lengths[index - 1];
      const segmentLength = lengths[index] - startLength || 1;
      const mix = (target - startLength) / segmentLength;
      const start = points[index - 1];
      const end = points[index];

      return {
        x: start.x + (end.x - start.x) * mix,
        y: start.y + (end.y - start.y) * mix,
      };
    },
  };
}

function pace(value) {
  const paced = value + 0.1 * Math.sin(value * Math.PI * 2);
  return Math.max(0, Math.min(1, paced));
}

const points = analemmaPoints();
const openPath = catmullRomPath(points, false);
const closedPath = catmullRomPath(points, true);
const sampler = buildSampler(points);
const state = {progress: 0};

heroMark.setAttribute('d', openPath);
glowMark.setAttribute('d', closedPath);
traceMark.setAttribute('d', openPath);

const outlineLength = heroMark.getTotalLength();
const traceLength = traceMark.getTotalLength();

function setStrokeWindow(node, totalLength, start, end) {
  const clampedStart = Math.max(0, Math.min(1, start));
  const clampedEnd = Math.max(clampedStart, Math.min(1, end));
  const visibleLength = Math.max(2, (clampedEnd - clampedStart) * totalLength);
  node.style.strokeDasharray = `${visibleLength} ${totalLength}`;
  node.style.strokeDashoffset = `${-clampedStart * totalLength}`;
}

function render() {
  const progress = pace(state.progress);
  const traceStart = Math.max(0, progress - TRACE_WINDOW);
  const orbPoint = sampler.sample(progress);

  setStrokeWindow(heroMark, outlineLength, 0, progress);
  setStrokeWindow(traceMark, traceLength, traceStart, progress);

  sunOrb.setAttribute('cx', String(orbPoint.x));
  sunOrb.setAttribute('cy', String(orbPoint.y));
}

heroMark.style.strokeDasharray = `0 ${outlineLength}`;
traceMark.style.strokeDasharray = `0 ${traceLength}`;
render();

gsap.set(glowMark, {transformOrigin: 'center center', opacity: 0, scale: 0.96});
gsap.set(heroMark, {transformOrigin: 'center center', fill: 'none', opacity: 0.96});
gsap.set(traceMark, {transformOrigin: 'center center', opacity: 0.35});
gsap.set(sunOrb, {transformOrigin: 'center center', opacity: 1, scale: 1});

gsap.timeline({repeat: -1, repeatDelay: 0.4, defaults: {ease: 'none'}})
  .fromTo(state, {progress: 0}, {
    progress: 1,
    duration: 4.8,
    onUpdate: render,
  })
  .to(glowMark, {
    opacity: 1,
    scale: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.05')
  .to(heroMark, {
    fill: '#faf138',
    duration: 0.8,
    ease: 'power2.out',
  }, '<')
  .to(traceMark, {
    opacity: 0,
    duration: 0.65,
    ease: 'power2.out',
  }, '<')
  .to(sunOrb, {
    opacity: 0,
    scale: 0.72,
    duration: 0.45,
    ease: 'power2.in',
  }, '<')
  .to({}, {duration: 0.75})
  .set(state, {progress: 0, onUpdate: render})
  .set(heroMark, {fill: 'none', opacity: 0.96})
  .set(glowMark, {opacity: 0, scale: 0.96})
  .set(traceMark, {opacity: 0.35})
  .set(sunOrb, {opacity: 1, scale: 1})
  .call(render);

gsap.to([heroMark, glowMark], {
  rotate: 1.2,
  duration: 3.8,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  transformOrigin: 'center center',
});

gsap.to(sunOrb, {
  scale: 1.12,
  duration: 1.6,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});
