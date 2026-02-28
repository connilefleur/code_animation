import {Circle, Line, Node, makeScene2D} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  easeInOutCubic,
  tween,
} from '@motion-canvas/core';
import {SUN_MATTERS_BLUE, SUN_MATTERS_YELLOW} from '../theme/colors';
import {BlackBackground} from './utils/background';
import {analemmaPoints, createPathSampler} from './utils/analemma';
import {BrandWordmark} from './utils/brandWordmark';

export default makeScene2D(function* (view) {
  const universe = createRef<Node>();
  const orbitA = createRef<Line>();
  const orbitB = createRef<Circle>();
  const logo = createRef<Line>();
  const tracer = createRef<Circle>();

  const phase = createSignal(0);
  const travel = createSignal(0);

  const logoPoints = analemmaPoints(320, {scaleX: 220, scaleY: 500, offsetY: 30});
  const sampler = createPathSampler(logoPoints);

  const earthPosition = () => {
    const angle = phase() * Math.PI * 2;
    return [Math.cos(angle) * 170, Math.sin(angle) * 90] as [number, number];
  };

  view.add(
    <>
      <BlackBackground />
      <Node ref={universe} scale={2.8}>
        <Line
          ref={orbitA}
          points={[
            [-260, 0],
            [260, 0],
          ]}
          stroke={SUN_MATTERS_BLUE}
          lineWidth={3}
          opacity={0.6}
        />
        <Circle
          size={[460, 250]}
          stroke={SUN_MATTERS_BLUE}
          lineWidth={2}
          opacity={0.26}
        />
        <Circle
          ref={orbitB}
          position={() => earthPosition()}
          size={120}
          stroke={SUN_MATTERS_BLUE}
          lineWidth={2}
          opacity={0.26}
        />
        <Circle
          position={() => earthPosition()}
          size={16}
          fill={SUN_MATTERS_BLUE}
          opacity={0.95}
        />
        <Circle
          position={() => {
            const [x, y] = earthPosition();
            const spin = phase() * Math.PI * 20;
            return [x + Math.cos(spin) * 52, y + Math.sin(spin) * 52];
          }}
          size={10}
          fill={SUN_MATTERS_BLUE}
          opacity={0.85}
        />
        <Line
          ref={logo}
          points={logoPoints}
          stroke={SUN_MATTERS_YELLOW}
          lineWidth={12}
          lineCap={'round'}
          lineJoin={'round'}
          end={0}
        />
        <Circle
          ref={tracer}
          position={() => sampler.sample(travel())}
          size={36}
          fill={SUN_MATTERS_YELLOW}
        />
      </Node>
      <BrandWordmark y={-840} />
    </>,
  );

  yield* all(
    universe().scale(1, 5.4, easeInOutCubic),
    logo().end(1, 5.4, easeInOutCubic),
    tween(5.4, value => {
      const smooth = easeInOutCubic(value);
      phase(smooth);
      travel(smooth);
    }),
  );

  yield* all(
    orbitA().opacity(0, 0.8),
    orbitB().opacity(0, 0.8),
    tracer().opacity(0, 0.8),
    logo().lineWidth(20, 0.8),
  );
});
