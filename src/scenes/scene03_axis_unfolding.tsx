import {Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createSignal, easeOutCubic, tween} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const axis = createRef<Line>();
  const wave = createRef<Line>();

  const spread = createSignal(0);

  view.add(
    <>
      <BlackBackground />
      <Line
        ref={axis}
        points={[
          [0, -920],
          [0, 920],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={5}
        opacity={0.75}
      />
      <Line
        ref={wave}
        points={() =>
          analemmaPoints(320, {
            scaleX: 220 * spread(),
            scaleY: 510,
            offsetY: 30,
          })
        }
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={12}
        lineCap={'round'}
        lineJoin={'round'}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* tween(3.6, value => {
    spread(easeOutCubic(value));
    axis().rotation(Math.sin(value * Math.PI * 8) * (1 - value) * 4.5);
  });

  yield* all(axis().opacity(0.18, 0.7), wave().lineWidth(20, 0.7));
});
