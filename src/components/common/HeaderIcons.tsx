import React from 'react';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { useTheme } from '../../theme';

export interface HeaderIconProps {
  size?: number;
  color?: string;
}

/**
 * Right-pointing chevron icon used in list option rows (Pages 12, 15, 19-22, 31-32, 36-38, 42-44).
 */
export function ChevronRightIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.5 6L15.5 12L9.5 18"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Gallery / photo library icon (Page 12).
 */
export function GalleryIcon({
  size = 22,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={3.5}
        y={4.5}
        width={17}
        height={15}
        rx={2.5}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
      <Circle cx={8.5} cy={9.5} r={1.4} fill={strokeColor} />
      <Path
        d="M4.5 17L9.5 12.2L13 15.5L15.8 12.8L19.5 17"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Camera icon (Page 12).
 */
export function CameraIcon({
  size = 22,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 8.5C4 7.4 4.9 6.5 6 6.5H8.2L9.6 4.5H14.4L15.8 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V8.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Circle
        cx={12}
        cy={13}
        r={3.2}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
    </Svg>
  );
}

/**
 * Document / file attachment icon (Pages 12, 13, 40, 41).
 */
export function FileIcon({
  size = 22,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 3.5H14L18.5 8V19.5C18.5 20.05 18.05 20.5 17.5 20.5H7C6.45 20.5 6 20.05 6 19.5V4.5C6 3.95 6.45 3.5 7 3.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M14 3.5V8H18.5"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Line
        x1={9}
        y1={12.5}
        x2={15.5}
        y2={12.5}
        stroke={strokeColor}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
      <Line
        x1={9}
        y1={16}
        x2={14}
        y2={16}
        stroke={strokeColor}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Small downward chevron used in model selector pill (Pages 11, 13, 14, 18, 39-41).
 */
export function ChevronDownIcon({
  size = 14,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.text.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 9.5L12 15L17.5 9.5"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Plus (+) icon used in the chat composer attachment button.
 */
export function PlusIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1={12}
        y1={5}
        x2={12}
        y2={19}
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <Line
        x1={5}
        y1={12}
        x2={19}
        y2={12}
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Magnifying glass icon used in the composer Search toggle and History search bar.
 */
export function SearchIcon({
  size = 16,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx={11}
        cy={11}
        r={6.5}
        stroke={strokeColor}
        strokeWidth={1.9}
      />
      <Line
        x1={15.8}
        y1={15.8}
        x2={20}
        y2={20}
        stroke={strokeColor}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Upward arrow icon used in the cyan Send button of the chat composer.
 */
export function ArrowUpIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.text.inverse;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1={12}
        y1={18.5}
        x2={12}
        y2={5.5}
        stroke={strokeColor}
        strokeWidth={2.1}
        strokeLinecap="round"
      />
      <Path
        d="M6.5 11L12 5.5L17.5 11"
        stroke={strokeColor}
        strokeWidth={2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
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
