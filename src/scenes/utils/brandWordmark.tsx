import {Txt} from '@motion-canvas/2d';
import {SUN_MATTERS_BLUE} from '../../theme/colors';

interface BrandWordmarkProps {
  y?: number;
  color?: string;
  opacity?: number;
  scale?: number;
}

const BRAND_FONT_FAMILY =
  'Nunito Sans, Quicksand, Avenir Next Rounded, Avenir Next, sans-serif';

export function BrandWordmark({
  y = -820,
  color = SUN_MATTERS_BLUE,
  opacity = 0.92,
  scale = 1,
}: BrandWordmarkProps) {
  return (
    <>
      <Txt
        y={y - 56 * scale}
        text={'sun'}
        fill={color}
        fontFamily={BRAND_FONT_FAMILY}
        fontWeight={500}
        fontSize={96 * scale}
        letterSpacing={10 * scale}
        opacity={opacity}
        textAlign={'center'}
      />
      <Txt
        y={y + 44 * scale}
        text={'matters'}
        fill={color}
        fontFamily={BRAND_FONT_FAMILY}
        fontWeight={500}
        fontSize={96 * scale}
        letterSpacing={6 * scale}
        opacity={opacity}
        textAlign={'center'}
      />
    </>
  );
}
