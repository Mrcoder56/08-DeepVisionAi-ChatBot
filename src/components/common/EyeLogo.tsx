import React, { useEffect, useId, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import { ANIMATION_DURATION } from '../../constants';
import type { VoiceAssistantState } from '../../types';

const VIEWBOX_WIDTH = 160;
const VIEWBOX_HEIGHT = 98;
const ASPECT_RATIO = VIEWBOX_HEIGHT / VIEWBOX_WIDTH;
const CENTER_X = 80;
const CENTER_Y = 49;

const SIZE_PRESETS = {
  sm: 32,
  md: 88,
  lg: 142,
} as const;

export type EyeLogoSize = keyof typeof SIZE_PRESETS | number;

export interface EyeLogoProps {
  size?: EyeLogoSize;
  state?: VoiceAssistantState;
  animated?: boolean;
}

interface CircuitTrace {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dotX?: number;
  dotY?: number;
  opacity: number;
}

const EYE_OUTER_PATH =
  'M 6 49 C 34 11 126 11 154 49 C 126 87 34 87 6 49 Z';
const EYE_INNER_PATH =
  'M 14 49 C 39 17 121 17 146 49 C 121 81 39 81 14 49 Z';
const EYE_SCLERA_PATH =
  'M 19 49 C 42 21 118 21 141 49 C 118 77 42 77 19 49 Z';

/**
 * High-detail cybernetic metallic Eye Logo for Deep Vision AI.
 * Preserves the exact almond geometry, metallic bezel highlights, sclera depth,
 * radial cyan micro-circuitry, and luminous pupil core from Figma.
 * Supports smooth Reanimated 4 idle blinking, gentle pupil drift, and state glow.
 */
export function EyeLogo({
  size = 'md',
  state = 'idle',
  animated = true,
}: EyeLogoProps): React.JSX.Element {
  const width = typeof size === 'number' ? size : SIZE_PRESETS[size];
  const height = Math.round(width * ASPECT_RATIO);

  const uid = useId().replace(/:/g, '');
  const ids = useMemo(
    () => ({
      bezelOuter: `bezelOuter_${uid}`,
      bezelInner: `bezelInner_${uid}`,
      sclera: `sclera_${uid}`,
      irisBg: `irisBg_${uid}`,
      irisGlow: `irisGlow_${uid}`,
      coreGlow: `coreGlow_${uid}`,
      scleraClip: `scleraClip_${uid}`,
    }),
    [uid],
  );

  const circuitTraces = useMemo<CircuitTrace[]>(() => {
    const traces: CircuitTrace[] = [];
    const count = 24;
    for (let i = 0; i < count; i += 1) {
      const angle = (i * 360) / count;
      const rad = (angle * Math.PI) / 180;
      const isLong = i % 2 === 0;
      const rStart = 18.5;
      const rEnd = isLong ? 30.5 : 26.5;
      traces.push({
        x1: CENTER_X + Math.cos(rad) * rStart,
        y1: CENTER_Y + Math.sin(rad) * rStart,
        x2: CENTER_X + Math.cos(rad) * rEnd,
        y2: CENTER_Y + Math.sin(rad) * rEnd,
        dotX: isLong ? CENTER_X + Math.cos(rad) * (rEnd + 1.5) : undefined,
        dotY: isLong ? CENTER_Y + Math.sin(rad) * (rEnd + 1.5) : undefined,
        opacity: isLong ? 0.65 : 0.38,
      });
    }
    return traces;
  }, []);

  const blinkScaleY = useSharedValue(1);
  const pupilOffsetX = useSharedValue(0);
  const pupilOffsetY = useSharedValue(0);
  const glowPulse = useSharedValue(1);

  useEffect(() => {
    if (!animated) {
      blinkScaleY.value = withTiming(1, {
        duration: ANIMATION_DURATION.fast,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }

    // Subtle natural blink without resetting when voice state changes
    blinkScaleY.value = withRepeat(
      withSequence(
        withDelay(
          3800,
          withTiming(0.08, {
            duration: 120,
            easing: Easing.in(Easing.quad),
          }),
        ),
        withTiming(1, {
          duration: 160,
          easing: Easing.out(Easing.quad),
        }),
        withDelay(400, withTiming(1, { duration: 10 })),
      ),
      -1,
      false,
    );
  }, [animated, blinkScaleY]);

  useEffect(() => {
    if (!animated) {
      pupilOffsetX.value = withTiming(0, { duration: ANIMATION_DURATION.fast });
      pupilOffsetY.value = withTiming(0, { duration: ANIMATION_DURATION.fast });
      glowPulse.value = withTiming(1, { duration: ANIMATION_DURATION.fast });
      return;
    }

    // Very gentle horizontal pupil micro-movement
    const driftRange = state === 'thinking' ? 2.2 : 1.0;
    pupilOffsetX.value = withRepeat(
      withSequence(
        withTiming(driftRange, {
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(-driftRange, {
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(0, {
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      false,
    );

    pupilOffsetY.value = withRepeat(
      withSequence(
        withTiming(-0.4, {
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(0.4, {
          duration: 2600,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      true,
    );

    const pulseMin =
      state === 'speaking'
        ? 0.7
        : state === 'listening'
          ? 0.74
          : state === 'thinking'
            ? 0.78
            : 0.88;
    const pulseDuration =
      state === 'speaking'
        ? 900
        : state === 'listening'
          ? 1100
          : state === 'thinking'
            ? 1400
            : 2200;

    glowPulse.value = withRepeat(
      withSequence(
        withTiming(pulseMin, {
          duration: pulseDuration,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(1, {
          duration: pulseDuration,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      false,
    );
  }, [animated, glowPulse, pupilOffsetX, pupilOffsetY, state]);

  const blinkStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: blinkScaleY.value }],
  }));

  const pupilStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: pupilOffsetX.value },
      { translateY: pupilOffsetY.value },
    ],
    opacity: glowPulse.value,
  }));

  return (
    <View style={[styles.container, { width, height }]}>
      <Animated.View style={[styles.layer, blinkStyle]}>
        {/* Static metallic eye shell + sclera + radial circuit iris */}
        <Svg
          width={width}
          height={height}
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}>
          <Defs>
            <LinearGradient id={ids.bezelOuter} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#6D889C" />
              <Stop offset="22%" stopColor="#263B4D" />
              <Stop offset="52%" stopColor="#0E1C2A" />
              <Stop offset="82%" stopColor="#3B576C" />
              <Stop offset="100%" stopColor="#85A4B8" />
            </LinearGradient>

            <LinearGradient id={ids.bezelInner} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#0B1520" />
              <Stop offset="50%" stopColor="#1B3144" />
              <Stop offset="100%" stopColor="#071019" />
            </LinearGradient>

            <LinearGradient id={ids.sclera} x1="0" y1="0.5" x2="1" y2="0.5">
              <Stop offset="0%" stopColor="#304A5E" />
              <Stop offset="16%" stopColor="#9AB5C8" />
              <Stop offset="34%" stopColor="#5D7D94" />
              <Stop offset="50%" stopColor="#13293C" />
              <Stop offset="66%" stopColor="#5D7D94" />
              <Stop offset="84%" stopColor="#9AB5C8" />
              <Stop offset="100%" stopColor="#304A5E" />
            </LinearGradient>

            <RadialGradient id={ids.irisBg} cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#082438" />
              <Stop offset="62%" stopColor="#061829" />
              <Stop offset="88%" stopColor="#04101C" />
              <Stop offset="100%" stopColor="#0B2234" />
            </RadialGradient>

            <ClipPath id={ids.scleraClip}>
              <Path d={EYE_SCLERA_PATH} />
            </ClipPath>
          </Defs>

          {/* Outer metallic almond frame */}
          <Path
            d={EYE_OUTER_PATH}
            fill={`url(#${ids.bezelInner})`}
            stroke={`url(#${ids.bezelOuter})`}
            strokeWidth={3.2}
          />

          {/* Inner metallic ridge */}
          <Path
            d={EYE_INNER_PATH}
            fill="#0A1724"
            stroke="#3C586E"
            strokeWidth={1.3}
            strokeOpacity={0.75}
          />

          {/* Sclera and clipped mechanical iris */}
          <G clipPath={`url(#${ids.scleraClip})`}>
            <Path d={EYE_SCLERA_PATH} fill={`url(#${ids.sclera})`} />

            {/* Subtle top eyelid shadow over sclera */}
            <Path
              d="M 14 49 C 39 14 121 14 146 49 C 121 31 39 31 14 49 Z"
              fill="#050E18"
              fillOpacity={0.55}
            />

            {/* Mechanical dark iris housing */}
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={36}
              fill={`url(#${ids.irisBg})`}
              stroke="#5A7E96"
              strokeWidth={1.6}
            />
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={33}
              fill="none"
              stroke="#29B6DE"
              strokeWidth={0.9}
              strokeOpacity={0.55}
            />
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={26.5}
              fill="none"
              stroke="#4AD6F7"
              strokeWidth={0.75}
              strokeDasharray="3 4"
              strokeOpacity={0.48}
            />

            {/* Radial cybernetic circuit lines */}
            {circuitTraces.map((trace, index) => (
              <G key={index}>
                <Line
                  x1={trace.x1}
                  y1={trace.y1}
                  x2={trace.x2}
                  y2={trace.y2}
                  stroke="#5EE0FA"
                  strokeWidth={0.9}
                  strokeOpacity={trace.opacity}
                  strokeLinecap="round"
                />
                {trace.dotX !== undefined && trace.dotY !== undefined ? (
                  <Circle
                    cx={trace.dotX}
                    cy={trace.dotY}
                    r={1.1}
                    fill="#8CF1FF"
                    fillOpacity={trace.opacity}
                  />
                ) : null}
              </G>
            ))}
          </G>
        </Svg>

        {/* Animated luminous iris ring + pupil core */}
        <Animated.View style={[StyleSheet.absoluteFill, pupilStyle]}>
          <Svg
            width={width}
            height={height}
            viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}>
            <Defs>
              <RadialGradient id={ids.irisGlow} cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="#9AF6FF" stopOpacity={0.95} />
                <Stop offset="45%" stopColor="#46D6F8" stopOpacity={0.55} />
                <Stop offset="100%" stopColor="#1486B8" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient id={ids.coreGlow} cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="#E6FDFF" stopOpacity={1} />
                <Stop offset="55%" stopColor="#72E9FF" stopOpacity={0.85} />
                <Stop offset="100%" stopColor="#1DA4CC" stopOpacity={0} />
              </RadialGradient>
            </Defs>

            {/* Cyan iris glow halo */}
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={23}
              fill={`url(#${ids.irisGlow})`}
              fillOpacity={0.42}
            />

            {/* Crisp luminous iris ring */}
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={17}
              fill="#04111E"
              stroke="#86F0FF"
              strokeWidth={2.4}
            />
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={13.5}
              fill="none"
              stroke="#45C8EA"
              strokeWidth={0.9}
              strokeOpacity={0.65}
            />

            {/* Pupil inner core glow */}
            <Circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={8.2}
              fill={`url(#${ids.coreGlow})`}
            />
            <Circle cx={CENTER_X} cy={CENTER_Y} r={4.2} fill="#C8FBFF" />

            {/* Crisp upper-right catchlight */}
            <Circle
              cx={CENTER_X + 7.5}
              cy={CENTER_Y - 7}
              r={1.7}
              fill="#FFFFFF"
              fillOpacity={0.92}
            />
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  layer: {
    width: '100%',
    height: '100%',
  },
});
