import {gsap} from 'gsap';

const heroMark = document.querySelector('#heroMark');
const glowMark = document.querySelector('#glowMark');
const sunOrb = document.querySelector('#sunOrb');

const openPath = [
  'M 0 -360',
  'C 88 -360, 118 -248, 106 -112',
  'C 95 28, 60 178, 0 366',
  'C -10 404, -26 456, -32 522',
  'C -36 586, -18 636, 0 655',
  'C 18 636, 36 586, 32 522',
  'C 26 456, 10 404, 0 366',
  'C -60 178, -95 28, -106 -112',
  'C -118 -248, -88 -360, 0 -360',
].join(' ');
const closedPath = `${openPath} Z`;
const state = {progress: 0};

heroMark.setAttribute('d', openPath);
glowMark.setAttribute('d', closedPath);

const outlineLength = heroMark.getTotalLength();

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
  const orbPoint = heroMark.getPointAtLength(currentLength);

  setStrokeWindowByLength(heroMark, outlineLength, 0, currentLength);

  sunOrb.setAttribute('cx', String(orbPoint.x));
  sunOrb.setAttribute('cy', String(orbPoint.y));
}

heroMark.style.strokeDasharray = `0 ${outlineLength}`;
render();

gsap.set(glowMark, {transformOrigin: 'center center', opacity: 0, scale: 0.96});
gsap.set(heroMark, {transformOrigin: 'center center', fill: 'none', opacity: 0.96});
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
