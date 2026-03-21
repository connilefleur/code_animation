import {gsap} from 'gsap';

const heroMark = document.querySelector('#heroMark');
const glowMark = document.querySelector('#glowMark');
const traceMark = document.querySelector('#traceMark');
const sunOrb = document.querySelector('#sunOrb');

const lerp = (a, b, t) => a + (b - a) * t;

function shapeProfile(t) {
  const upperWidth = lerp(72, 122, t);
  const upperHeight = lerp(255, 325, t);
  const waistY = lerp(255, 365, t);
  const waistWidth = lerp(6, 14, t);
  const lowerWidth = lerp(42, 28, t);
  const lowerHeight = lerp(138, 188, t);
  const tilt = lerp(-10, 10, t);

  const path = [
    `M 0 ${-upperHeight}`,
    `C ${upperWidth * 0.96 + tilt} ${-upperHeight}, ${upperWidth} ${-95}, ${upperWidth * 0.52} ${52}`,
    `C ${upperWidth * 0.34} ${128}, ${waistWidth} ${waistY - 38}, 0 ${waistY}`,
    `C ${-waistWidth} ${waistY - 38}, ${-upperWidth * 0.34} ${128}, ${-upperWidth * 0.52} ${52}`,
    `C ${-upperWidth} ${-95}, ${-(upperWidth * 0.96) + tilt} ${-upperHeight}, 0 ${-upperHeight}`,
    'Z',
    `M 0 ${waistY}`,
    `C ${lowerWidth * 0.62} ${waistY + 48}, ${lowerWidth} ${waistY + lowerHeight * 0.42}, ${lowerWidth * 0.42} ${waistY + lowerHeight}`,
    `C ${lowerWidth * 0.18} ${waistY + lowerHeight * 1.18}, ${6 + t * 4} ${waistY + lowerHeight * 1.3}, 0 ${waistY + lowerHeight * 1.3}`,
    `C ${-(6 + t * 4)} ${waistY + lowerHeight * 1.3}, ${-lowerWidth * 0.18} ${waistY + lowerHeight * 1.18}, ${-lowerWidth * 0.42} ${waistY + lowerHeight}`,
    `C ${-lowerWidth} ${waistY + lowerHeight * 0.42}, ${-lowerWidth * 0.62} ${waistY + 48}, 0 ${waistY}`,
    'Z',
  ].join(' ');

  const trace = [
    `M 0 ${-upperHeight}`,
    `C ${upperWidth * 0.82} ${-upperHeight + 10}, ${upperWidth * 0.86} ${80}, ${upperWidth * 0.18} ${waistY - 20}`,
    `C ${lowerWidth * 0.8} ${waistY + 72}, ${lowerWidth * 0.72} ${waistY + lowerHeight * 0.72}, 0 ${waistY + lowerHeight * 1.3}`,
  ].join(' ');

  return {path, trace, orbY: waistY + lowerHeight * 1.3};
}

const state = {morph: 0};
const setFrame = () => {
  const frame = shapeProfile(state.morph);
  heroMark.setAttribute('d', frame.path);
  glowMark.setAttribute('d', frame.path);
  traceMark.setAttribute('d', frame.trace);
  sunOrb.setAttribute('cy', String(frame.orbY));
};

setFrame();

gsap.timeline({repeat: -1, repeatDelay: 0.35, defaults: {ease: 'sine.inOut'}})
  .fromTo(state, {morph: 0.05}, {
    morph: 1,
    duration: 2.8,
    onUpdate: setFrame,
  })
  .to(state, {
    morph: 0,
    duration: 2.8,
    onUpdate: setFrame,
  });

gsap.fromTo(traceMark, {opacity: 0.08}, {opacity: 0.3, duration: 1.5, yoyo: true, repeat: -1, ease: 'sine.inOut'});
gsap.fromTo(sunOrb, {scale: 0.8, transformOrigin: 'center center'}, {scale: 1.1, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut'});
gsap.fromTo([heroMark, glowMark], {rotate: -2, transformOrigin: 'center center'}, {rotate: 2, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut'});
