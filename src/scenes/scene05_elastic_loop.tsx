import {Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeInOutCubic} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints, circlePoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const loop = createRef<Line>();
  const topForce = createRef<Circle>();
  const bottomForce = createRef<Circle>();

  const fromCircle = circlePoints(320, 320);
  const toAnalemma = analemmaPoints(320, {scaleX: 220, scaleY: 500, offsetY: 30});

  view.add(
    <>
      <BlackBackground />
      <Line
        ref={loop}
        points={fromCircle}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={13}
        lineCap={'round'}
        lineJoin={'round'}
        closed
      />
      <Circle
        ref={topForce}
        y={-320}
        size={26}
        fill={SUN_MATTERS_BLUE}
        opacity={0}
      />
      <Circle
        ref={bottomForce}
        y={320}
        size={26}
        fill={SUN_MATTERS_BLUE}
        opacity={0}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* all(topForce().opacity(0.85, 0.3), bottomForce().opacity(0.85, 0.3));

  yield* all(
    loop().points(toAnalemma, 3.1, easeInOutCubic),
    topForce().y(-700, 2.2),
    bottomForce().y(760, 2.2),
    loop().rotation(14, 0.7).to(-8, 0.6).to(0, 0.8),
  );

  yield* all(
    topForce().opacity(0, 0.5),
    bottomForce().opacity(0, 0.5),
    loop().lineWidth(20, 0.6),
  );
});
