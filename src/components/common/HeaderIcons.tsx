import React from 'react';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { useTheme } from '../../theme';

export interface HeaderIconProps {
  size?: number;
  color?: string;
}

/**
 * Official 4-color Google "G" icon used on Sign In screen (Page 33).
 */
export function GoogleGIcon({ size = 20 }: HeaderIconProps): React.JSX.Element {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21.8 12.23C21.8 11.42 21.73 10.82 21.58 10.2H12.2V13.88H17.71C17.6 14.8 17 16.18 15.67 17.11L15.65 17.24L18.59 19.52L18.79 19.54C20.66 17.81 21.8 15.27 21.8 12.23Z"
        fill="#4285F4"
      />
      <Path
        d="M12.2 22C14.9 22 17.17 21.11 18.8 19.54L15.67 17.11C14.83 17.69 13.7 18.1 12.2 18.1C9.56 18.1 7.32 16.36 6.52 13.95L6.4 13.96L3.35 16.33L3.31 16.45C4.93 19.67 8.3 22 12.2 22Z"
        fill="#34A853"
      />
      <Path
        d="M6.52 13.95C6.31 13.33 6.19 12.67 6.19 12C6.19 11.33 6.31 10.67 6.51 10.05L6.5 9.91L3.41 7.5L3.31 7.55C2.64 8.88 2.26 10.39 2.26 12C2.26 13.61 2.64 15.12 3.31 16.45L6.52 13.95Z"
        fill="#FBBC05"
      />
      <Path
        d="M12.2 5.9C14.08 5.9 15.35 6.71 16.07 7.39L18.88 4.65C17.16 3.05 14.9 2 12.2 2C8.3 2 4.93 4.33 3.31 7.55L6.51 10.05C7.32 7.64 9.56 5.9 12.2 5.9Z"
        fill="#EA4335"
      />
    </Svg>
  );
}

/**
 * Lock icon used in Privacy policy / Privacy and data rows (Pages 31, 32, 36).
 */
export function LockIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={5}
        y={10.5}
        width={14}
        height={9.5}
        rx={2.2}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
      <Path
        d="M8.5 10.5V7.5C8.5 5.57 10.07 4 12 4C13.93 4 15.5 5.57 15.5 7.5V10.5"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Info circle (i) icon used in About Deep Vision AI and Report a problem (Pages 31, 32, 38).
 */
export function InfoCircleIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx={12}
        cy={12}
        r={8.5}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
      <Line
        x1={12}
        y1={11}
        x2={12}
        y2={16}
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Circle cx={12} cy={8} r={1} fill={strokeColor} />
    </Svg>
  );
}

/**
 * Feedback message icon used in Settings -> Feedback & report a problem (Pages 31, 32).
 */
export function FeedbackIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 5.5H19C19.83 5.5 20.5 6.17 20.5 7V15.5C20.5 16.33 19.83 17 19 17H9L5 20V7C5 6.17 5 5.5 5 5.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Log out icon used in Settings -> Log out (Page 31).
 */
export function LogOutIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 5H7C5.9 5 5 5.9 5 7V17C5 18.1 5.9 19 7 19H14"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path
        d="M10.5 12H19.5M19.5 12L16.5 9M19.5 12L16.5 15"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * User outline icon used in Guest profile card & Sign in with Google row (Page 32).
 */
export function UserIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx={12}
        cy={8.5}
        r={3.5}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
      <Path
        d="M5.5 19.5C5.5 16.46 8.41 14 12 14C15.59 14 18.5 16.46 18.5 19.5"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Diamond / gem icon used in Premium plans, Subscription review, and Settings (Pages 28-32).
 */
export function DiamondIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 4.5H17.5L21 9.5L12 19.5L3 9.5L6.5 4.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Line
        x1={3}
        y1={9.5}
        x2={21}
        y2={9.5}
        stroke={strokeColor}
        strokeWidth={1.6}
      />
      <Path
        d="M9.5 4.5L8 9.5L12 19.5L16 9.5L14.5 4.5"
        stroke={strokeColor}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Clock icon used in Daily limit reached screen (Page 27).
 */
export function ClockIcon({
  size = 24,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx={12}
        cy={12}
        r={8.5}
        stroke={strokeColor}
        strokeWidth={1.85}
      />
      <Path
        d="M12 7.5V12L15 14"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Edit pencil icon used in Conversation options -> Rename chat (Page 22).
 */
export function EditPencilIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14.5 5.5L18.5 9.5L8.5 19.5H4.5V15.5L14.5 5.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M12.5 7.5L16.5 11.5"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Trash bin icon used in Delete chat / Delete all chats / Delete account (Pages 22, 24, 31-32, 34-35, 37).
 */
export function TrashIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.text.danger;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1={4.5}
        y1={7}
        x2={19.5}
        y2={7}
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Path
        d="M9.5 4.5H14.5"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Path
        d="M6.5 7L7.4 18.5C7.48 19.35 8.2 20 9.05 20H14.95C15.8 20 16.52 19.35 16.6 18.5L17.5 7"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinejoin="round"
      />
      <Line
        x1={10}
        y1={11}
        x2={10}
        y2={16}
        stroke={strokeColor}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
      <Line
        x1={14}
        y1={11}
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
 * Gear / settings icon used in top-right History header (Pages 21, 25, 42, 43).
 */
export function SettingsIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle
        cx={12}
        cy={12}
        r={3}
        stroke={strokeColor}
        strokeWidth={1.85}
      />
    </Svg>
  );
}

/**
 * Chat bubble icon used in History text chat items and Empty History badge (Pages 21, 25, 42).
 */
export function ChatBubbleIcon({
  size = 20,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 5.5H19C19.83 5.5 20.5 6.17 20.5 7V15.5C20.5 16.33 19.83 17 19 17H9.5L5.5 20V17H5C4.17 17 3.5 16.33 3.5 15.5V7C3.5 6.17 4.17 5.5 5 5.5Z"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Three horizontal dots (...) icon used in History item options button (Pages 21, 42).
 */
export function MoreDotsIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const fillColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={6} cy={12} r={1.5} fill={fillColor} />
      <Circle cx={12} cy={12} r={1.5} fill={fillColor} />
      <Circle cx={18} cy={12} r={1.5} fill={fillColor} />
    </Svg>
  );
}

/**
 * Checkmark icon used in selected AI model & subscription plan rows (Pages 15, 28, 29).
 */
export function CheckIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12.5L9.5 17L19 7.5"
        stroke={strokeColor}
        strokeWidth={2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Copy (overlapping squares) icon used in AI response toolbar & Share screen (Pages 14, 19, 44).
 */
export function CopyIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={9}
        y={9}
        width={11}
        height={11}
        rx={2}
        stroke={strokeColor}
        strokeWidth={1.8}
      />
      <Path
        d="M15 9V6C15 4.9 14.1 4 13 4H6C4.9 4 4 4.9 4 6V13C4 14.1 4.9 15 6 15H9"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Share (box with upward arrow) icon used in AI response toolbar & Share screen (Pages 14, 19, 22, 31-32, 44).
 */
export function ShareIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 15V4M12 4L8 8M12 4L16 8"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5 13.5V18C5 19.1 5.9 20 7 20H17C18.1 20 19 19.1 19 18V13.5"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/**
 * Flag (report) icon used in AI response toolbar & Report screen (Pages 14, 20).
 */
export function FlagIcon({
  size = 18,
  color,
}: HeaderIconProps): React.JSX.Element {
  const { colors } = useTheme();
  const strokeColor = color ?? colors.accent.primary;

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line
        x1={6}
        y1={4}
        x2={6}
        y2={20}
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinecap="round"
      />
      <Path
        d="M6 5H17.5L15 9L17.5 13H6"
        stroke={strokeColor}
        strokeWidth={1.85}
        strokeLinejoin="round"
      />
    </Svg>
  );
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
