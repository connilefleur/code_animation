import {Circle, Line, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createRefArray, sequence} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaAt, analemmaPoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const s1 = createRef<Line>();
  const s2 = createRef<Line>();
  const s3 = createRef<Line>();
  const s4 = createRef<Line>();
  const logo = createRef<Line>();
  const anchors = createRefArray<Circle>();

  const points = analemmaPoints(320, {scaleX: 220, scaleY: 500, offsetY: 30});
  const quarter = Math.floor((points.length - 1) / 4);

  const segment1 = points.slice(0, quarter + 1);
  const segment2 = points.slice(quarter, quarter * 2 + 1);
  const segment3 = points.slice(quarter * 2, quarter * 3 + 1);
  const segment4 = points.slice(quarter * 3);

  const top = analemmaAt(0.25, {scaleX: 220, scaleY: 500, offsetY: 30});
  const bottom = analemmaAt(0.75, {scaleX: 220, scaleY: 500, offsetY: 30});
  const right = analemmaAt(0.125, {scaleX: 220, scaleY: 500, offsetY: 30});
  const left = analemmaAt(0.625, {scaleX: 220, scaleY: 500, offsetY: 30});

  view.add(
    <>
      <BlackBackground />
      {[top, bottom, left, right].map(position => (
        <Circle
          ref={anchors}
          position={position}
          size={16}
          fill={SUN_MATTERS_BLUE}
          opacity={0}
        />
      ))}
      <Line ref={s1} points={segment1} stroke={SUN_MATTERS_YELLOW} lineWidth={3} end={0} />
      <Line ref={s2} points={segment2} stroke={SUN_MATTERS_YELLOW} lineWidth={3} end={0} />
      <Line ref={s3} points={segment3} stroke={SUN_MATTERS_YELLOW} lineWidth={3} end={0} />
      <Line ref={s4} points={segment4} stroke={SUN_MATTERS_YELLOW} lineWidth={3} end={0} />
      <Line
        ref={logo}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={20}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* sequence(0.06, ...anchors.map(anchor => anchor.opacity(0.95, 0.14)));

  yield* sequence(
    0.14,
    s1().end(1, 0.9),
    s2().end(1, 0.9),
    s3().end(1, 0.9),
    s4().end(1, 0.9),
  );

  yield* all(
    logo().opacity(1, 0.6),
    s1().opacity(0, 0.6),
    s2().opacity(0, 0.6),
    s3().opacity(0, 0.6),
    s4().opacity(0, 0.6),
    ...anchors.map(anchor => anchor.opacity(0, 0.6)),
  );
});
