import React from 'react';
import Svg, { Rect } from 'react-native-svg';
import { useTheme } from '../../theme';

export interface WaveformIconProps {
  size?: number;
  color?: string;
}

const BARS = [
  { x: 1.5, y: 7.5, height: 5 },
  { x: 4.7, y: 5, height: 10 },
  { x: 7.9, y: 2.5, height: 15 },
  { x: 11.1, y: 6, height: 8 },
  { x: 14.3, y: 4, height: 12 },
  { x: 17.5, y: 7.5, height: 5 },
] as const;

/**
 * Compact 6-bar cyan waveform icon matching the inline voice badge on
 * Welcome (Page 2) and Voice mode pills (Pages 11, 13, 14, 18, 39, 40, 41).
 */
export function WaveformIcon({
  size = 20,
  color,
}: WaveformIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const fill = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 21 20">
      {BARS.map((bar, index) => (
        <Rect
          key={index}
          x={bar.x}
          y={bar.y}
          width={1.7}
          height={bar.height}
          rx={0.85}
          fill={fill}
        />
      ))}
    </Svg>
  );
}
