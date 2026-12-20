import React, { useCallback } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../../features/home';
import { LaunchScreen, WelcomeScreen } from '../../features/onboarding';
import {
  MicrophoneAccessScreen,
  VoiceConversationScreen,
  VoiceRecapScreen,
  VoiceUnavailableScreen,
} from '../../features/voice';
import { ROUTE_NAMES } from '../routes/routeNames';
import type {
  RootStackParamList,
  RootStackScreenProps,
} from '../types/navigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

function LaunchRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.LAUNCH>): React.JSX.Element {
  const handleReady = useCallback(() => {
    navigation.replace(ROUTE_NAMES.WELCOME);
  }, [navigation]);

  return <LaunchScreen onReady={handleReady} />;
}

function WelcomeRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.WELCOME>): React.JSX.Element {
  const handleGetStarted = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HOME);
  }, [navigation]);

  return <WelcomeScreen onGetStarted={handleGetStarted} />;
}

function HomeRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.HOME>): React.JSX.Element {
  const handleStartVoice = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.MICROPHONE_ACCESS);
  }, [navigation]);

  return <HomeScreen onStartVoice={handleStartVoice} />;
}

function MicrophoneAccessRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.MICROPHONE_ACCESS>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleNotNow = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_UNAVAILABLE);
  }, [navigation]);

  const handleAllowMicrophone = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_CONVERSATION);
  }, [navigation]);

  return (
    <MicrophoneAccessScreen
      onBack={handleBack}
      onNotNow={handleNotNow}
      onAllowMicrophone={handleAllowMicrophone}
    />
  );
}

function VoiceConversationRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.VOICE_CONVERSATION>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleEndSession = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_RECAP);
  }, [navigation]);

  return (
    <VoiceConversationScreen
      onBack={handleBack}
      onClose={handleBack}
      onEndSession={handleEndSession}
    />
  );
}

function VoiceRecapRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.VOICE_RECAP>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleNewVoice = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_CONVERSATION);
  }, [navigation]);

  return (
    <VoiceRecapScreen
      onBack={handleBack}
      onNewVoiceConversation={handleNewVoice}
    />
  );
}

function VoiceUnavailableRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.VOICE_UNAVAILABLE>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleTryAgain = useCallback(() => {
    navigation.replace(ROUTE_NAMES.MICROPHONE_ACCESS);
  }, [navigation]);

  return (
    <VoiceUnavailableScreen
      onBack={handleBack}
      onTryVoiceAgain={handleTryAgain}
    />
  );
}

export function RootNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName={ROUTE_NAMES.LAUNCH}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        animationDuration: 380,
        contentStyle: { backgroundColor: '#040A12' },
      }}>
      <Stack.Screen name={ROUTE_NAMES.LAUNCH} component={LaunchRoute} />
      <Stack.Screen name={ROUTE_NAMES.WELCOME} component={WelcomeRoute} />
      <Stack.Screen name={ROUTE_NAMES.HOME} component={HomeRoute} />
      <Stack.Screen
        name={ROUTE_NAMES.MICROPHONE_ACCESS}
        component={MicrophoneAccessRoute}
      />
      <Stack.Screen
        name={ROUTE_NAMES.VOICE_CONVERSATION}
        component={VoiceConversationRoute}
      />
      <Stack.Screen
        name={ROUTE_NAMES.VOICE_RECAP}
        component={VoiceRecapRoute}
      />
      <Stack.Screen
        name={ROUTE_NAMES.VOICE_UNAVAILABLE}
        component={VoiceUnavailableRoute}
      />
    </Stack.Navigator>
  );
}
