import {gsap} from 'gsap';

const heroMark = document.querySelector('#heroMark');
const glowMark = document.querySelector('#glowMark');
const traceMark = document.querySelector('#traceMark');
const drawMaskPath = document.querySelector('#drawMaskPath');
const traceMaskPath = document.querySelector('#traceMaskPath');
const sunOrb = document.querySelector('#sunOrb');

const TRACE_WINDOW = 0.18;

const guidePath = [
  'M 0 -360',
  'C 84 -360, 108 -250, 100 -120',
  'C 92 24, 58 170, 0 320',
  'C -20 382, -34 470, 0 655',
  'C 34 470, 20 382, 0 320',
  'C -58 170, -92 24, -100 -120',
  'C -108 -250, -84 -360, 0 -360',
].join(' ');
const closedShape = `${guidePath} Z`;
const state = {progress: 0};

heroMark.setAttribute('d', closedShape);
glowMark.setAttribute('d', closedShape);
traceMark.setAttribute('d', closedShape);
drawMaskPath.setAttribute('d', guidePath);
traceMaskPath.setAttribute('d', guidePath);

const guideLength = drawMaskPath.getTotalLength();
const traceWindowLength = TRACE_WINDOW * guideLength;

function setStrokeWindowByLength(node, totalLength, startLength, endLength) {
  const clampedStart = Math.max(0, Math.min(totalLength, startLength));
  const clampedEnd = Math.max(clampedStart, Math.min(totalLength, endLength));
  const visibleLength = Math.max(2, clampedEnd - clampedStart);
  node.style.strokeDasharray = `${visibleLength} ${totalLength}`;
  node.style.strokeDashoffset = `${-clampedStart}`;
}

function render() {
  const progress = Math.max(0, Math.min(1, state.progress));
  const currentLength = progress * guideLength;
  const traceStartLength = Math.max(0, currentLength - traceWindowLength);
  const orbPoint = drawMaskPath.getPointAtLength(currentLength);

  setStrokeWindowByLength(drawMaskPath, guideLength, 0, currentLength);
  setStrokeWindowByLength(traceMaskPath, guideLength, traceStartLength, currentLength);

  sunOrb.setAttribute('cx', String(orbPoint.x));
  sunOrb.setAttribute('cy', String(orbPoint.y));
}

drawMaskPath.style.strokeDasharray = `0 ${guideLength}`;
traceMaskPath.style.strokeDasharray = `0 ${guideLength}`;
render();

gsap.set(glowMark, {transformOrigin: 'center center', opacity: 0, scale: 0.98});
gsap.set(heroMark, {transformOrigin: 'center center', opacity: 0.96});
gsap.set(traceMark, {transformOrigin: 'center center', opacity: 0.24});
gsap.set(sunOrb, {transformOrigin: 'center center', opacity: 1, scale: 1});

gsap.timeline({repeat: -1, repeatDelay: 0.35, defaults: {ease: 'none'}})
  .fromTo(state, {progress: 0}, {
    progress: 1,
    duration: 4.8,
    ease: 'none',
    onUpdate: render,
  })
  .to(glowMark, {
    opacity: 1,
    scale: 1,
    duration: 0.75,
    ease: 'power2.out',
  }, '-=0.04')
  .to(traceMark, {
    opacity: 0,
    duration: 0.55,
    ease: 'power2.out',
  }, '<')
  .to(sunOrb, {
    opacity: 0,
    scale: 0.78,
    duration: 0.4,
    ease: 'power2.in',
  }, '<')
  .to({}, {duration: 0.65})
  .set(state, {progress: 0, onUpdate: render})
  .set(glowMark, {opacity: 0, scale: 0.98})
  .set(traceMark, {opacity: 0.24})
  .set(sunOrb, {opacity: 1, scale: 1})
  .call(render);

gsap.to([heroMark, glowMark], {
  rotate: 0.9,
  duration: 3.8,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  transformOrigin: 'center center',
});

gsap.to(sunOrb, {
  scale: 1.08,
  duration: 1.6,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});
