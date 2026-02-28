import {Circle, Line, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createRefArray} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const guideA = createRef<Line>();
  const guideB = createRef<Line>();
  const guideC = createRef<Line>();
  const sketch = createRef<Line>();
  const hero = createRef<Line>();
  const dust = createRefArray<Circle>();

  const points = analemmaPoints(320, {scaleX: 220, scaleY: 500, offsetY: 30});
  const dustSeeds = points.filter((_, index) => index % 32 === 0).slice(0, 10);

  view.add(
    <>
      <BlackBackground />
      <Line
        ref={guideA}
        points={[
          [0, -900],
          [0, 900],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.34}
      />
      <Line
        ref={guideB}
        points={[
          [-540, 30],
          [540, 30],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={2}
        opacity={0.26}
      />
      <Line
        ref={guideC}
        points={[
          [-300, -500],
          [300, -500],
          [300, 560],
          [-300, 560],
          [-300, -500],
        ]}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={1.8}
        opacity={0.2}
        lineDash={[8, 10]}
      />
      <Line
        ref={sketch}
        points={points}
        stroke={SUN_MATTERS_BLUE}
        lineWidth={3}
        lineDash={[10, 10]}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.75}
      />
      <Line
        ref={hero}
        points={points}
        stroke={SUN_MATTERS_YELLOW}
        lineWidth={19}
        lineCap={'round'}
        lineJoin={'round'}
        end={0}
      />
      {dustSeeds.map(position => (
        <Circle
          ref={dust}
          position={position}
          size={8}
          fill={SUN_MATTERS_BLUE}
          opacity={0.45}
        />
      ))}
      <Txt
        position={[-420, -560]}
        text={'23.4 deg'}
        fill={SUN_MATTERS_BLUE}
        fontFamily={'Fira Sans'}
        fontWeight={500}
        fontSize={28}
        opacity={0.75}
      />
      <Txt
        position={[365, 605]}
        text={'EQUINOX'}
        fill={SUN_MATTERS_BLUE}
        fontFamily={'Fira Sans'}
        fontWeight={500}
        fontSize={26}
        opacity={0.72}
      />
      <BrandWordmark y={-840} />
    </>,
  );

  yield* hero().end(1, 3.3);

  yield* all(
    guideA().opacity(0, 0.8),
    guideB().opacity(0, 0.8),
    guideC().opacity(0, 0.8),
    sketch().opacity(0, 0.8),
    ...dust.map((particle, index) =>
      all(
        particle.position(
          [
            dustSeeds[index][0] + (index - 4.5) * 24,
            dustSeeds[index][1] - 90 - index * 7,
          ],
          0.8,
        ),
        particle.opacity(0, 0.8),
        particle.scale(0, 0.8),
      ),
    ),
  );
});
