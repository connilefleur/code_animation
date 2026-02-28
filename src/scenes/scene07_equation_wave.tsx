import {Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, easeInOutCubic} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints, wavePoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const wave = createRef<Line>();

  const fromWave = wavePoints(260, 1200, 130, 1.5);
  const toAnalemma = analemmaPoints(260, {scaleX: 220, scaleY: 500, offsetY: 30});

  view.add(
    <>
      <BlackBackground />
      <Line
        points={[
          [-620, 0],
          [620, 0],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.2}
      />
      <Line
        ref={wave}
        points={fromWave}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={10}
        lineCap={'round'}
        lineJoin={'round'}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* all(
    wave().points(toAnalemma, 3.4, easeInOutCubic),
    wave().stroke(SUN_MATTERS_YELLOW, 2.6),
    wave().lineWidth(20, 3.4),
  );
});
