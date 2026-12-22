import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../../constants';
import type { VoiceAssistantState } from '../../types';

const EYE_LOGO_IMAGE = require('../../assets/images/eye_logo.png');
const EYE_LOGO_SM_IMAGE = require('../../assets/images/eye_logo_sm.png');

const IMAGE_WIDTH = 683;
const IMAGE_HEIGHT = 435;
const ASPECT_RATIO = IMAGE_HEIGHT / IMAGE_WIDTH;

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

/**
 * Exact Figma Eye Logo artwork for Deep Vision AI.
 * Preserves original shape, proportions, colors, metallic texture, and glow
 * while keeping Reanimated 4 idle blinking, gentle movement, and state pulse.
 */
export function EyeLogo({
  size = 'md',
  state = 'idle',
  animated = true,
}: EyeLogoProps): React.JSX.Element {
  const width = typeof size === 'number' ? size : SIZE_PRESETS[size];
  const height = Math.round(width * ASPECT_RATIO);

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

    // Very gentle horizontal micro-movement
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

  const motionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: pupilOffsetX.value },
      { translateY: pupilOffsetY.value },
    ],
    opacity: glowPulse.value,
  }));

  const imageSource = width <= 48 ? EYE_LOGO_SM_IMAGE : EYE_LOGO_IMAGE;

  if (!animated) {
    return (
      <View style={[styles.container, { width, height }]}>
        <Image
          source={imageSource}
          resizeMode="contain"
          fadeDuration={0}
          style={styles.image}
          accessibilityLabel="Deep Vision AI eye logo"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { width, height }]}>
      <Animated.View style={[styles.layer, blinkStyle]}>
        <Animated.View style={[styles.layer, motionStyle]}>
          <Image
            source={imageSource}
            resizeMode="contain"
            resizeMethod="resize"
            fadeDuration={0}
            style={styles.image}
            accessibilityLabel="Deep Vision AI eye logo"
          />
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
  image: {
    width: '100%',
    height: '100%',
  },
});
