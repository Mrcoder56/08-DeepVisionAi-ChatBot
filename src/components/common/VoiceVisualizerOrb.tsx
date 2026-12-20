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
  Defs,
  Line,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import { ANIMATION_DURATION } from '../../constants';
import { useTheme } from '../../theme';

const VIEWBOX = 272;
const CENTER = VIEWBOX / 2;
const OUTER_TICK_R = 135;
const MAJOR_TICK_INNER_R = 126.5;
const MINOR_TICK_INNER_R = 130;
const ORBIT_R = 114;
const INNER_DISC_R = 100.5;
const DOTTED_R = 88.5;

/**
 * Exact 23-bar waveform silhouette matching the Figma Voice Orb (Pages 1 & 3).
 * Normalized heights expressed in pixels relative to the 272px viewBox.
 */
const WAVE_BAR_HEIGHTS = [
  11, 16, 12, 20, 15, 25, 19, 32, 24, 38, 29, 44, 33, 39, 25, 33, 20, 26, 16,
  21, 13, 16, 11,
] as const;

export type VoiceOrbVariant = 'cyan' | 'thinking' | 'muted';

export interface VoiceVisualizerOrbProps {
  /** Rendered diameter in dp (scales proportionally from the 272px design baseline). */
  size?: number;
  variant?: VoiceOrbVariant;
  animated?: boolean;
  /** Intensity multiplier for bar motion (subtle on Launch/Home, richer on Listening/Speaking). */
  activityLevel?: 'subtle' | 'active' | 'muted';
}

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  radius: number,
  startAngleDeg: number,
  endAngleDeg: number,
): string {
  const start = polarToCartesian(cx, cy, radius, startAngleDeg);
  const end = polarToCartesian(cx, cy, radius, endAngleDeg);
  const largeArcFlag = endAngleDeg - startAngleDeg <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

interface AnimatedWaveBarProps {
  baseHeight: number;
  width: number;
  color: string;
  index: number;
  animated: boolean;
  amplitude: number;
}

function AnimatedWaveBar({
  baseHeight,
  width,
  color,
  index,
  animated,
  amplitude,
}: AnimatedWaveBarProps): React.JSX.Element {
  const scaleY = useSharedValue(1);

  useEffect(() => {
    if (!animated || amplitude <= 0) {
      scaleY.value = withTiming(1, {
        duration: ANIMATION_DURATION.fast,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }

    // Deterministic phase-shifted smooth oscillation
    const phaseDelay = (index % 7) * 95;
    const duration = 560 + (index % 5) * 110;
    const minScale = Math.max(0.55, 1 - amplitude);
    const maxScale = 1 + amplitude;

    scaleY.value = withDelay(
      phaseDelay,
      withRepeat(
        withSequence(
          withTiming(maxScale, {
            duration,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(minScale, {
            duration,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      ),
    );
  }, [amplitude, animated, index, scaleY]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    transform: [{ scaleY: scaleY.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height: baseHeight,
          borderRadius: width / 2,
          backgroundColor: color,
        },
        animatedBarStyle,
      ]}
    />
  );
}

/**
 * Circular Voice Visualizer Orb matching the Deep Vision AI Figma reference.
 * Layers: radial ambient glow, 60-tick dial ring, rotating dual orbital arcs
 * with glowing terminal dots, translucent inner disc + dotted ring, and 23
 * animated pill waveform bars.
 */
export function VoiceVisualizerOrb({
  size = 272,
  variant = 'cyan',
  animated = true,
  activityLevel = 'subtle',
}: VoiceVisualizerOrbProps): React.JSX.Element {
  const { colors } = useTheme();
  const uid = useId().replace(/:/g, '');
  const scale = size / VIEWBOX;

  const palette = useMemo(() => {
    if (variant === 'thinking') {
      return {
        ambient: '#4B3A9E',
        tickMajor: 'rgba(180, 169, 250, 0.48)',
        tickMinor: 'rgba(180, 169, 250, 0.18)',
        outerTrack: 'rgba(130, 114, 214, 0.42)',
        arcStroke: '#C6BDFF',
        arcGlow: 'rgba(168, 152, 255, 0.28)',
        arcDot: '#DED8FF',
        innerCenter: 'rgba(46, 36, 94, 0.68)',
        innerEdge: 'rgba(22, 18, 52, 0.48)',
        innerBorder: 'rgba(164, 148, 245, 0.40)',
        innerDotted: 'rgba(150, 134, 232, 0.40)',
        waveCenter: '#B9AEFF',
        waveEdge: '#786EC4',
      };
    }
    if (variant === 'muted') {
      return {
        ambient: '#334155',
        tickMajor: 'rgba(160, 176, 194, 0.42)',
        tickMinor: 'rgba(160, 176, 194, 0.16)',
        outerTrack: 'rgba(120, 136, 154, 0.36)',
        arcStroke: '#C8D3DF',
        arcGlow: 'rgba(180, 194, 208, 0.20)',
        arcDot: '#E2E8F0',
        innerCenter: 'rgba(34, 48, 64, 0.62)',
        innerEdge: 'rgba(18, 28, 40, 0.46)',
        innerBorder: 'rgba(148, 163, 184, 0.34)',
        innerDotted: 'rgba(130, 146, 166, 0.32)',
        waveCenter: '#94A3B8',
        waveEdge: '#64748B',
      };
    }
    return {
      ambient: colors.orb.ambientGlow,
      tickMajor: colors.orb.tickMajor,
      tickMinor: colors.orb.tickMinor,
      outerTrack: colors.orb.outerTrack,
      arcStroke: colors.orb.arcStroke,
      arcGlow: colors.orb.arcGlow,
      arcDot: colors.orb.arcDot,
      innerCenter: colors.orb.innerFillCenter,
      innerEdge: colors.orb.innerFillEdge,
      innerBorder: colors.orb.innerBorder,
      innerDotted: colors.orb.innerDotted,
      waveCenter: colors.orb.waveCenter,
      waveEdge: colors.orb.waveEdge,
    };
  }, [colors.orb, variant]);

  const ticks = useMemo(() => {
    const list = [];
    for (let i = 0; i < 60; i += 1) {
      const angle = i * 6 - 90; // 0 = 12 o'clock
      const isMajor = i % 5 === 0;
      const isCardinal = i % 15 === 0;
      const innerR = isMajor ? MAJOR_TICK_INNER_R : MINOR_TICK_INNER_R;
      const p1 = polarToCartesian(CENTER, CENTER, innerR, angle);
      const p2 = polarToCartesian(CENTER, CENTER, OUTER_TICK_R, angle);
      list.push({
        key: i,
        x1: p1.x,
        y1: p1.y,
        x2: p2.x,
        y2: p2.y,
        stroke: isMajor ? palette.tickMajor : palette.tickMinor,
        strokeWidth: isCardinal ? 1.5 : isMajor ? 1.25 : 0.95,
      });
    }
    return list;
  }, [palette.tickMajor, palette.tickMinor]);

  // Exact opposed 180-degree orbital arcs matching Page 1 (9:25->12:30 and 3:25->6:30)
  const topArcPath = useMemo(
    () => describeArc(CENTER, CENTER, ORBIT_R, 192, 284),
    [],
  );
  const bottomArcPath = useMemo(
    () => describeArc(CENTER, CENTER, ORBIT_R, 12, 104),
    [],
  );
  const topArcDot = useMemo(
    () => polarToCartesian(CENTER, CENTER, ORBIT_R, 284),
    [],
  );
  const bottomArcDot = useMemo(
    () => polarToCartesian(CENTER, CENTER, ORBIT_R, 104),
    [],
  );

  const rotation = useSharedValue(0);
  const glowScale = useSharedValue(1);

  useEffect(() => {
    if (!animated || activityLevel === 'muted') {
      rotation.value = withTiming(0, {
        duration: ANIMATION_DURATION.normal,
        easing: Easing.out(Easing.cubic),
      });
      glowScale.value = withTiming(1, {
        duration: ANIMATION_DURATION.fast,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }

    const cycleMs = activityLevel === 'active' ? 12000 : 18000;
    rotation.value = withRepeat(
      withTiming(360, {
        duration: cycleMs,
        easing: Easing.linear,
      }),
      -1,
      false,
    );

    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.03, {
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
        }),
        withTiming(0.98, {
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
        }),
      ),
      -1,
      false,
    );
  }, [activityLevel, animated, glowScale, rotation]);

  const orbitalAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
  }));

  const waveAmplitude =
    activityLevel === 'muted' ? 0 : activityLevel === 'active' ? 0.28 : 0.14;
  const barWidth = Math.max(2.2, 2.9 * scale);
  const barGap = Math.max(2.2, 2.9 * scale);

  const ambientGlowId = `orbAmbient_${uid}`;
  const innerDiscGradId = `orbInner_${uid}`;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Ambient radial glow */}
      <Animated.View style={[StyleSheet.absoluteFill, glowAnimatedStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <RadialGradient id={ambientGlowId} cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={palette.ambient} stopOpacity={0.34} />
              <Stop
                offset="65%"
                stopColor={palette.ambient}
                stopOpacity={0.14}
              />
              <Stop offset="100%" stopColor={palette.ambient} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={CENTER}
            fill={`url(#${ambientGlowId})`}
          />
        </Svg>
      </Animated.View>

      {/* Static ticks, outer track, inner disc, and dotted ring */}
      <Svg
        style={StyleSheet.absoluteFill}
        width={size}
        height={size}
        viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
        <Defs>
          <RadialGradient id={innerDiscGradId} cx="50%" cy="46%" r="54%">
            <Stop offset="0%" stopColor={palette.innerCenter} />
            <Stop offset="100%" stopColor={palette.innerEdge} />
          </RadialGradient>
        </Defs>

        {ticks.map(t => (
          <Line
            key={t.key}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.stroke}
            strokeWidth={t.strokeWidth}
            strokeLinecap="round"
          />
        ))}

        {/* Thin outer orbit track */}
        <Circle
          cx={CENTER}
          cy={CENTER}
          r={ORBIT_R}
          fill="none"
          stroke={palette.outerTrack}
          strokeWidth={1.1}
        />

        {/* Inner translucent disc + border */}
        <Circle
          cx={CENTER}
          cy={CENTER}
          r={INNER_DISC_R}
          fill={`url(#${innerDiscGradId})`}
          stroke={palette.innerBorder}
          strokeWidth={1.1}
        />

        {/* Inner dotted circle */}
        <Circle
          cx={CENTER}
          cy={CENTER}
          r={DOTTED_R}
          fill="none"
          stroke={palette.innerDotted}
          strokeWidth={1.25}
          strokeDasharray="1.5 6.4"
          strokeLinecap="round"
        />
      </Svg>

      {/* Smoothly rotating opposed cyan orbital arcs + glowing dots */}
      <Animated.View style={[StyleSheet.absoluteFill, orbitalAnimatedStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {/* Soft glow underneath arcs */}
          <Path
            d={topArcPath}
            fill="none"
            stroke={palette.arcGlow}
            strokeWidth={6.5}
            strokeLinecap="round"
          />
          <Path
            d={bottomArcPath}
            fill="none"
            stroke={palette.arcGlow}
            strokeWidth={6.5}
            strokeLinecap="round"
          />

          {/* Crisp bright cyan arcs */}
          <Path
            d={topArcPath}
            fill="none"
            stroke={palette.arcStroke}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <Path
            d={bottomArcPath}
            fill="none"
            stroke={palette.arcStroke}
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {/* Glowing terminal dots */}
          <Circle
            cx={topArcDot.x}
            cy={topArcDot.y}
            r={6.8}
            fill={palette.arcGlow}
          />
          <Circle
            cx={topArcDot.x}
            cy={topArcDot.y}
            r={3.5}
            fill={palette.arcDot}
          />

          <Circle
            cx={bottomArcDot.x}
            cy={bottomArcDot.y}
            r={6.8}
            fill={palette.arcGlow}
          />
          <Circle
            cx={bottomArcDot.x}
            cy={bottomArcDot.y}
            r={3.5}
            fill={palette.arcDot}
          />
        </Svg>
      </Animated.View>

      {/* Centered 23-bar animated waveform */}
      <View
        style={[styles.waveformRow, { columnGap: barGap }]}
        pointerEvents="none">
        {WAVE_BAR_HEIGHTS.map((barHeight, index) => {
          const distFromCenter =
            Math.abs(index - (WAVE_BAR_HEIGHTS.length - 1) / 2) /
            ((WAVE_BAR_HEIGHTS.length - 1) / 2);
          const barColor =
            distFromCenter < 0.52 ? palette.waveCenter : palette.waveEdge;

          return (
            <AnimatedWaveBar
              key={index}
              index={index}
              baseHeight={Math.max(6, barHeight * scale)}
              width={barWidth}
              color={barColor}
              animated={animated}
              amplitude={waveAmplitude}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
