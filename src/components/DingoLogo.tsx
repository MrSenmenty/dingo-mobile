import Svg, { Circle, Line, Path } from 'react-native-svg';

import { colors } from '@/theme/colors';

type Props = {
  size?: number;
  color?: string;      // couleur des sommets
  background?: string; // couleur des découpes (doit être celle du fond)
};

// Logo DINGO « sommets » : deux oreilles de dingo en montagnes enneigées.
// Repris de la maquette « Glacier · logo principal ».
export function DingoLogo({ size = 64, color = colors.primary, background = colors.background }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessibilityLabel="Logo DINGO">
      <Path d="M10 170 L70 60 L100 110 L130 40 L190 170 Z" fill={color} />
      <Path d="M70 60 L58 82 L70 76 L82 82 Z M130 40 L116 66 L130 58 L144 66 Z" fill={background} />
      <Path d="M78 170 L100 140 L122 170 Z" fill={background} />
      <Circle cx="86" cy="152" r="5" fill={background} />
      <Circle cx="114" cy="152" r="5" fill={background} />
      <Line x1="10" y1="170" x2="190" y2="170" stroke={background} strokeWidth="8" strokeLinecap="round" />
    </Svg>
  );
}
