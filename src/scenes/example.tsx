import {Circle, Line, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';

export default makeScene2D(function* (view) {
  const analemma = createRef<Line>();
  const sun = createRef<Circle>();
  const label = createRef<Txt>();

  const analemmaPoints: [number, number][] = [];
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * Math.PI * 2;
    const x = Math.sin(t) * 220;
    const y = Math.sin(2 * t) * 500 + 40;
    analemmaPoints.push([x, y]);
  }

  view.add(
    <>
      <Line
        points={[
          [0, -860],
          [0, 860],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.25}
      />
      <Line
        points={[
          [-300, 40],
          [300, 40],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.2}
      />
      <Line
        ref={analemma}
        points={analemmaPoints}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={12}
        lineJoin={'round'}
        end={0}
      />
      <Circle
        ref={sun}
        position={[0, 40]}
        size={56}
        fill={SUN_MATTERS_YELLOW}
        scale={0}
      />
      <Txt
        ref={label}
        y={-860}
        text={'SUN MATTERS ANALEMMA'}
        fill={SUN_MATTERS_BLUE}
        fontFamily={'Fira Sans'}
        fontWeight={600}
        fontSize={56}
        opacity={0}
      />
    </>,
  );

  yield* all(
    analemma().end(1, 3),
    sun().scale(1, 1.2),
    label().opacity(1, 1.2),
  );

  yield* sun().scale(1.12, 0.6).to(1, 0.6);
});
