import {Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, easeInOutSine, tween} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaAt, analemmaPoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const trace = createRef<Line>();
  const sun = createRef<Circle>();

  const progress = createSignal(0);
  const points = analemmaPoints(320, {xScale: 6.9, yScale: 20.5, offsetY: 20});

  view.add(
    <>
      <BlackBackground />
      <Line
        points={[
          [-520, -520],
          [520, -520],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={3}
        opacity={0.45}
      />
      <Line
        points={[
          [-520, 560],
          [520, 560],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={3}
        opacity={0.45}
      />
      <Line
        points={[
          [0, -900],
          [0, 900],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.2}
      />
      <Line
        ref={trace}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={11}
        lineCap={'round'}
        lineJoin={'round'}
        end={0}
      />
      <Circle
        ref={sun}
        position={() => analemmaAt(progress(), {xScale: 6.9, yScale: 20.5, offsetY: 20})}
        size={44}
        fill={SUN_MATTERS_YELLOW}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* all(
    trace().end(1, 5.2, easeInOutSine),
    tween(5.2, value => progress(easeInOutSine(value))),
  );

  yield* all(sun().opacity(0, 0.35), trace().lineWidth(20, 0.6));
});
