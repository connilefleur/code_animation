import {Circle, Line, Rect, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createRefArray, sequence} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const gnomon = createRef<Rect>();
  const plane = createRef<Line>();
  const trace = createRef<Line>();
  const marks = createRefArray<Circle>();

  const points = analemmaPoints(26, {scaleX: 170, scaleY: 250, offsetY: 220});

  view.add(
    <>
      <BlackBackground />
      <Rect
        ref={gnomon}
        width={10}
        height={520}
        y={-140}
        fill={SUN_MATTERS_BLUE}
        radius={5}
        opacity={0.85}
      />
      <Line
        ref={plane}
        points={[
          [-560, 220],
          [560, 220],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={3}
        opacity={0.45}
      />
      <Line
        ref={trace}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={9}
        lineCap={'round'}
        lineJoin={'round'}
        end={0}
      />
      {points.map(position => (
        <Circle
          ref={marks}
          position={position}
          size={13}
          fill={SUN_MATTERS_BLUE}
          opacity={0}
        />
      ))}
      <BrandWordmark y={-840} />
    </>,
  );

  yield* sequence(0.06, ...marks.map(mark => mark.opacity(0.95, 0.12)));
  yield* trace().end(1, 1.2);

  yield* all(
    ...marks.map(mark => mark.opacity(0, 0.7)),
    gnomon().opacity(0, 0.9),
    plane().opacity(0, 0.9),
    trace().lineWidth(20, 0.9),
  );
});
