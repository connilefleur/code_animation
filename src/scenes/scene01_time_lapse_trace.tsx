import {Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, tween} from '@motion-canvas/core';
import {SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints, createPathSampler} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const trace = createRef<Line>();
  const logoFill = createRef<Line>();
  const logo = createRef<Line>();
  const sun = createRef<Circle>();

  const points = analemmaPoints(480);
  const sampler = createPathSampler(points);
  const progress = createSignal(0);

  const pacedProgress = () => {
    const value = progress();
    const paced = value + 0.1 * Math.sin(value * Math.PI * 2);
    return Math.max(0, Math.min(1, paced));
  };

  view.add(
    <>
      <BlackBackground />
      <Line
        ref={trace}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={8}
        lineCap={'round'}
        lineJoin={'round'}
        start={() => Math.max(0, pacedProgress() - 0.18)}
        end={() => pacedProgress()}
        opacity={0.35}
      />
      <Line
        ref={logoFill}
        points={points}
        fill={SUN_MATTERS_YELLOW}
        lineWidth={0}
        closed
        opacity={0}
      />
      <Line
        ref={logo}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={12}
        lineCap={'round'}
        lineJoin={'round'}
        end={() => pacedProgress()}
        opacity={0}
      />
      <Circle
        ref={sun}
        position={() => sampler.sample(pacedProgress())}
        size={44}
        fill={SUN_MATTERS_YELLOW}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* all(
    tween(4.8, value => progress(value)),
    logo().opacity(1, 0.8),
  );

  yield* all(
    sun().opacity(0, 0.45),
    trace().opacity(0, 0.8),
    logoFill().opacity(1, 0.8),
  );
});
