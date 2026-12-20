import React from 'react';
import Svg, { Line, Path, Rect } from 'react-native-svg';
import { useTheme } from '../../theme';

export interface HeaderIconProps {
  size?: number;
  color?: string;
}

/**
 * Left-pointing chevron icon used in top-left Back buttons across subscreens.
 */
export function BackChevronIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 6L9 12L15 18"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Outline microphone icon used in Microphone Access (Page 4), Voice controls,
 * Text Chat composer, and History items.
 */
export function MicrophoneIcon({
  size = 26,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={9}
        y={3}
        width={6}
        height={11}
        rx={3}
        stroke={strokeColor}
        strokeWidth={1.85}
      />
      <Path
        d="M5.5 11.5C5.5 15.09 8.41 18 12 18C15.59 18 18.5 15.09 18.5 11.5"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Line
        x1={12}
        y1={18}
        x2={12}
        y2={21.2}
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Line
        x1={9}
        y1={21.2}
        x2={15}
        y2={21.2}
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Close (X) icon used in top-right modal/session close buttons.
 */
export function CloseIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Muted microphone (mic with slash) icon used in Voice controls (Pages 5-7, 10).
 */
export function MicOffIcon({
  size = 22,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 5.5C9 3.84 10.34 2.5 12 2.5C13.66 2.5 15 3.84 15 5.5V11.2"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path
        d="M9 10.5V11.5C9 13.16 10.34 14.5 12 14.5C12.46 14.5 12.9 14.39 13.29 14.2"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path
        d="M5.5 11.5C5.5 15.09 8.41 18 12 18C13.32 18 14.55 17.6 15.58 16.92M18.5 11.5C18.5 12.48 18.28 13.41 17.89 14.25"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={12}
        y1={18}
        x2={12}
        y2={21}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={4}
        y1={4}
        x2={20}
        y2={20}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Keyboard icon used in the "Text" mode switch button on Voice conversation screens.
 */
export function KeyboardIcon({
  size = 22,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={3}
        y={6}
        width={18}
        height={12}
        rx={2.5}
        stroke={strokeColor}
        strokeWidth={1.75}
      />
      <Line
        x1={6.5}
        y1={10}
        x2={7.5}
        y2={10}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={10.5}
        y1={10}
        x2={11.5}
        y2={10}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={14.5}
        y1={10}
        x2={15.5}
        y2={10}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={17.5}
        y1={10}
        x2={17.5}
        y2={10}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Line
        x1={7.5}
        y1={14}
        x2={16.5}
        y2={14}
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Stop square outline icon used in the "End" circular button on Voice conversation screens.
 */
export function StopSquareIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.text.danger;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={5.5}
        y={5.5}
        width={13}
        height={13}
        rx={2.5}
        stroke={strokeColor}
        strokeWidth={2}
      />
    </Svg>
  );
}

/**
 * 4-point sparkle icon used in Home header (Page 3), Model selector (Page 15),
 * and Daily Allowance badge (Page 26).
 */
export function SparkleIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3.2L14.2 9.8L20.8 12L14.2 14.2L12 20.8L9.8 14.2L3.2 12L9.8 9.8L12 3.2Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * 3-line staggered menu/history icon used in top-right header buttons
 * (Pages 3, 4, 9, 10, 11, 13, 14, 18, 39, 40, 41).
 */
export function MenuIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1={4.5}
        y1={7}
        x2={19.5}
        y2={7}
        stroke={strokeColor}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <Line
        x1={4.5}
        y1={12}
        x2={16}
        y2={12}
        stroke={strokeColor}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <Line
        x1={4.5}
        y1={17}
        x2={13}
        y2={17}
        stroke={strokeColor}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </Svg>
  );
}
