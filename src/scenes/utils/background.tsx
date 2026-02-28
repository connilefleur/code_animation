import {Rect} from '@motion-canvas/2d';

export function BlackBackground() {
  return (
    <Rect
      size={[2400, 2400]}
      fill={'#000000'}
      zIndex={-100}
    />
  );
}
