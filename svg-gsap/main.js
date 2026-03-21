import {gsap} from 'gsap';

const heroMark = document.querySelector('#heroMark');
const glowMark = document.querySelector('#glowMark');
const traceMark = document.querySelector('#traceMark');
const sunOrb = document.querySelector('#sunOrb');

const TRACE_WINDOW = 0.18;

const openPath = [
  'M 0 -360',
  'C 92 -360, 116 -250, 104 -110',
  'C 92 30, 58 170, 10 315',
  'C 6 332, 2 349, 0 366',
  'C 5 398, 18 448, 20 520',
  'C 21 575, 14 625, 0 655',
  'C -14 625, -21 575, -20 520',
  'C -18 448, -5 398, 0 366',
  'C -2 349, -6 332, -10 315',
  'C -58 170, -92 30, -104 -110',
  'C -116 -250, -92 -360, 0 -360',
].join(' ');
const closedPath = `${openPath} Z`;
const state = {progress: 0};

heroMark.setAttribute('d', openPath);
glowMark.setAttribute('d', closedPath);
traceMark.setAttribute('d', openPath);

const outlineLength = heroMark.getTotalLength();
const traceLength = traceMark.getTotalLength();
const traceWindowLength = TRACE_WINDOW * traceLength;

function setStrokeWindowByLength(node, totalLength, startLength, endLength) {
  const clampedStart = Math.max(0, Math.min(totalLength, startLength));
  const clampedEnd = Math.max(clampedStart, Math.min(totalLength, endLength));
  const visibleLength = Math.max(2, clampedEnd - clampedStart);
  node.style.strokeDasharray = `${visibleLength} ${totalLength}`;
  node.style.strokeDashoffset = `${-clampedStart}`;
}

function render() {
  const progress = Math.max(0, Math.min(1, state.progress));
  const currentLength = progress * outlineLength;
  const traceStartLength = Math.max(0, currentLength - traceWindowLength);
  const orbPoint = heroMark.getPointAtLength(currentLength);

  setStrokeWindowByLength(heroMark, outlineLength, 0, currentLength);
  setStrokeWindowByLength(traceMark, traceLength, traceStartLength, currentLength);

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
    ease: 'none',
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
