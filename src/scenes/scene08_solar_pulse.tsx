import {Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, easeInOutSine, tween} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints, createPathSampler} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const base = createRef<Line>();
  const pulse = createRef<Line>();
  const sun = createRef<Circle>();

  const travel = createSignal(0);
  const points = analemmaPoints(360, {scaleX: 220, scaleY: 500, offsetY: 30});
  const sampler = createPathSampler(points);

  view.add(
    <>
      <BlackBackground />
      <Line
        ref={base}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={9}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.22}
      />
      <Line
        ref={pulse}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={20}
        lineCap={'round'}
        lineJoin={'round'}
        start={() => Math.max(0, travel() - 0.09)}
        end={() => travel()}
      />
      <Circle
        ref={sun}
        position={() => sampler.sample(travel())}
        size={42}
        fill={SUN_MATTERS_YELLOW}
        shadowColor={SUN_MATTERS_YELLOW}
        shadowBlur={30}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* tween(5.1, value => travel(easeInOutSine(value)));

  yield* all(
    pulse().opacity(0, 0.5),
    sun().opacity(0, 0.5),
    base().opacity(1, 0.7),
    base().lineWidth(20, 0.7),
  );
});
