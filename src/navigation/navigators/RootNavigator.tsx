import React, { useCallback } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ChatAttachment } from '../../components/inputs';
import {
  AttachmentsScreen,
  type AttachmentSource,
} from '../../features/attachments';
import { SignInScreen } from '../../features/authentication';
import {
  ReportResponseScreen,
  ShareResponseScreen,
  TextChatScreen,
  VoiceDictationScreen,
  type ChatMessage,
} from '../../features/chat';
import {
  ConversationOptionsScreen,
  DeleteChatConfirmScreen,
  HistoryScreen,
  RenameChatScreen,
} from '../../features/history';
import { HomeScreen } from '../../features/home';
import { useAuth, useConversations } from '../../hooks';
import { ModelSelectorScreen } from '../../features/models';
import { LaunchScreen, WelcomeScreen } from '../../features/onboarding';
import {
  AboutScreen,
  DeleteAccountConfirmScreen,
  DeleteAllChatsConfirmScreen,
  PrivacyDataScreen,
  SettingsScreen,
} from '../../features/settings';
import {
  FreeMessagesScreen,
  PremiumScreen,
  SubscriptionReviewScreen,
} from '../../features/subscriptions';
import {
  HelpFeedbackScreen,
  TellFriendScreen,
} from '../../features/support';
import {
  MicrophoneAccessScreen,
  VoiceConversationScreen,
  VoiceRecapScreen,
  VoiceUnavailableScreen,
} from '../../features/voice';
import { ROUTE_NAMES } from '../routes/routeNames';
import { colors } from '../../theme';
import {
  checkMicrophonePermission,
  requestMicrophonePermission,
} from '../../utils';
import {
  INITIAL_CONVERSATIONS,
  type ConversationItem,
} from '../../services/mock';
import type {
  RootStackParamList,
  RootStackScreenProps,
} from '../types/navigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

async function ensureMicrophonePermission(): Promise<boolean> {
  const alreadyGranted = await checkMicrophonePermission();
  if (alreadyGranted) {
    return true;
  }
  return requestMicrophonePermission();
}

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
    navigation.replace(ROUTE_NAMES.HOME);
  }, [navigation]);

  const handleSignIn = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.SIGN_IN);
  }, [navigation]);

  return (
    <WelcomeScreen
      onGetStarted={handleGetStarted}
      onSignInWithGoogle={handleSignIn}
    />
  );
}

function HomeRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.HOME>): React.JSX.Element {
  const handleStartVoice = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.MICROPHONE_ACCESS);
  }, [navigation]);

  const handleSwitchToText = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.TEXT_CHAT);
  }, [navigation]);

  const handleOpenMenu = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [navigation]);

  const handleOpenSparkle = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.FREE_MESSAGES);
  }, [navigation]);

  return (
    <HomeScreen
      onStartVoice={handleStartVoice}
      onSwitchToText={handleSwitchToText}
      onOpenSparkle={handleOpenSparkle}
      onOpenMenu={handleOpenMenu}
    />
  );
}

function MicrophoneAccessRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.MICROPHONE_ACCESS>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleContinue = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_CONVERSATION);
  }, [navigation]);

  const handleOpenMenu = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [navigation]);

  return (
    <MicrophoneAccessScreen
      onBack={handleBack}
      onNotNow={handleBack}
      onAllowMicrophone={handleContinue}
      onOpenMenu={handleOpenMenu}
    />
  );
}

function VoiceConversationRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.VOICE_CONVERSATION>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSwitchToText = useCallback(() => {
    navigation.replace(ROUTE_NAMES.TEXT_CHAT);
  }, [navigation]);

  const handleEndSession = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_RECAP);
  }, [navigation]);

  return (
    <VoiceConversationScreen
      onBack={handleBack}
      onClose={handleBack}
      onSwitchToText={handleSwitchToText}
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

  const handleContinueInText = useCallback(() => {
    const lisbonConversation = INITIAL_CONVERSATIONS.find(
      c => c.id === 'conv-lisbon',
    );
    navigation.replace(ROUTE_NAMES.TEXT_CHAT, {
      chatTitle: 'Lisbon weekend',
      initialMessages: lisbonConversation?.messages,
    });
  }, [navigation]);

  const handleNewVoice = useCallback(() => {
    navigation.replace(ROUTE_NAMES.VOICE_CONVERSATION);
  }, [navigation]);

  const handleOpenMenu = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [navigation]);

  return (
    <VoiceRecapScreen
      onBack={handleBack}
      onContinueInText={handleContinueInText}
      onNewVoiceConversation={handleNewVoice}
      onOpenMenu={handleOpenMenu}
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

  const handleContinueInText = useCallback(() => {
    const lisbonConversation = INITIAL_CONVERSATIONS.find(
      c => c.id === 'conv-lisbon',
    );
    navigation.replace(ROUTE_NAMES.TEXT_CHAT, {
      chatTitle: 'Lisbon weekend',
      initialMessages: lisbonConversation?.messages,
    });
  }, [navigation]);

  const handleOpenMenu = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [navigation]);

  return (
    <VoiceUnavailableScreen
      onBack={handleBack}
      onTryVoiceAgain={handleTryAgain}
      onContinueInText={handleContinueInText}
      onOpenMenu={handleOpenMenu}
    />
  );
}

function TextChatRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.TEXT_CHAT>): React.JSX.Element {
  const activeModel = route.params?.selectedModel ?? 'GPT-4o';

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSwitchToVoice = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.MICROPHONE_ACCESS);
  }, [navigation]);

  const handleOpenAttachments = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.ATTACHMENTS);
  }, [navigation]);

  const handleOpenModelSelector = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.MODEL_SELECTOR, {
      currentModel: activeModel,
    });
  }, [activeModel, navigation]);

  const handleOpenDictation = useCallback(async () => {
    const granted = await ensureMicrophonePermission();
    if (granted) {
      navigation.navigate(ROUTE_NAMES.VOICE_DICTATION);
    }
  }, [navigation]);

  const handleShareResponse = useCallback(
    (message: ChatMessage) => {
      navigation.navigate(ROUTE_NAMES.SHARE_RESPONSE, {
        title: message.title,
        body: message.body,
      });
    },
    [navigation],
  );

  const handleReportResponse = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.REPORT_RESPONSE);
  }, [navigation]);

  const handlePressFreeChats = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.FREE_MESSAGES, { mode: 'limitReached' });
  }, [navigation]);

  const handleOpenMenu = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [navigation]);

  return (
    <TextChatScreen
      chatTitle={route.params?.chatTitle}
      initialMessages={route.params?.initialMessages}
      selectedModel={activeModel}
      incomingAttachment={route.params?.attachment}
      initialDraft={route.params?.draft}
      isDictatedDraft={route.params?.isDictatedDraft}
      onBack={handleBack}
      onOpenMenu={handleOpenMenu}
      onPressFreeChats={handlePressFreeChats}
      onSwitchToVoice={handleSwitchToVoice}
      onOpenAttachments={handleOpenAttachments}
      onOpenModelSelector={handleOpenModelSelector}
      onOpenDictation={handleOpenDictation}
      onShareResponse={handleShareResponse}
      onReportResponse={handleReportResponse}
    />
  );
}

const MOCK_ATTACHMENTS: Record<
  AttachmentSource,
  { attachment: ChatAttachment; draft: string }
> = {
  files: {
    attachment: { name: 'Bottom sheet notes.pdf', source: 'files' },
    draft: 'Can you help me build this bottom sheet?',
  },
  gallery: {
    attachment: { name: 'Bottom sheet sketch.jpg', source: 'gallery' },
    draft: 'Can you help me build the bottom sheet in this sketch?',
  },
  camera: {
    attachment: { name: 'Whiteboard capture.jpg', source: 'camera' },
    draft: 'Can you help me build the bottom sheet in this photo?',
  },
};

function AttachmentsRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.ATTACHMENTS>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSelectSource = useCallback(
    (source: AttachmentSource) => {
      const { attachment, draft } = MOCK_ATTACHMENTS[source];
      navigation.navigate(
        ROUTE_NAMES.TEXT_CHAT,
        { attachment, draft },
        { merge: true },
      );
    },
    [navigation],
  );

  return (
    <AttachmentsScreen
      onBack={handleBack}
      onClose={handleBack}
      onSelectSource={handleSelectSource}
    />
  );
}

function ModelSelectorRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.MODEL_SELECTOR>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleConfirm = useCallback(
    (modelName: string) => {
      navigation.navigate(
        ROUTE_NAMES.TEXT_CHAT,
        { selectedModel: modelName },
        { merge: true },
      );
    },
    [navigation],
  );

  return (
    <ModelSelectorScreen
      currentModel={route.params?.currentModel ?? 'GPT-4o'}
      onBack={handleBack}
      onClose={handleBack}
      onConfirmModel={handleConfirm}
    />
  );
}

function VoiceDictationRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.VOICE_DICTATION>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleConversionComplete = useCallback(
    (transcript: string) => {
      navigation.navigate(
        ROUTE_NAMES.TEXT_CHAT,
        { draft: transcript, isDictatedDraft: true },
        { merge: true },
      );
    },
    [navigation],
  );

  return (
    <VoiceDictationScreen
      onBack={handleBack}
      onClose={handleBack}
      onConversionComplete={handleConversionComplete}
    />
  );
}

function ShareResponseRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.SHARE_RESPONSE>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <ShareResponseScreen
      responseTitle={route.params?.title}
      responseBody={route.params?.body}
      onBack={handleBack}
      onClose={handleBack}
    />
  );
}

function ReportResponseRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.REPORT_RESPONSE>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return <ReportResponseScreen onBack={handleBack} onClose={handleBack} />;
}

function HistoryRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.HISTORY>): React.JSX.Element {
  const { conversations } = useConversations();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleOpenConversation = useCallback(
    (item: ConversationItem) => {
      navigation.navigate(ROUTE_NAMES.TEXT_CHAT, {
        chatTitle: item.title,
        initialMessages: item.messages,
      });
    },
    [navigation],
  );

  const handleNewConversation = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.TEXT_CHAT);
  }, [navigation]);

  const handleOpenOptions = useCallback(
    (item: ConversationItem) => {
      navigation.navigate(ROUTE_NAMES.CONVERSATION_OPTIONS, {
        conversationId: item.id,
        conversationTitle: item.title,
      });
    },
    [navigation],
  );

  const handleOpenSettings = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.SETTINGS);
  }, [navigation]);

  return (
    <HistoryScreen
      conversations={conversations}
      onBack={handleBack}
      onOpenSettings={handleOpenSettings}
      onOpenConversation={handleOpenConversation}
      onOpenOptions={handleOpenOptions}
      onNewConversation={handleNewConversation}
    />
  );
}

function ConversationOptionsRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.CONVERSATION_OPTIONS>): React.JSX.Element {
  const { conversations } = useConversations();
  const activeConversation = conversations.find(
    c => c.id === route.params.conversationId,
  );
  const currentTitle =
    activeConversation?.title ?? route.params.conversationTitle;

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleRenameChat = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.RENAME_CHAT, {
      conversationId: route.params.conversationId,
      currentTitle,
    });
  }, [currentTitle, navigation, route.params.conversationId]);

  const handleShareResponse = useCallback(() => {
    const lastAssistantMessage = [...(activeConversation?.messages ?? [])]
      .reverse()
      .find(message => message.role === 'assistant');

    navigation.navigate(
      ROUTE_NAMES.SHARE_RESPONSE,
      lastAssistantMessage
        ? {
            title: lastAssistantMessage.title ?? currentTitle,
            body: lastAssistantMessage.body,
          }
        : undefined,
    );
  }, [activeConversation?.messages, currentTitle, navigation]);

  const handleDeleteChat = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.DELETE_CHAT_CONFIRM, {
      conversationId: route.params.conversationId,
    });
  }, [navigation, route.params.conversationId]);

  return (
    <ConversationOptionsScreen
      conversationTitle={currentTitle}
      onBack={handleBack}
      onClose={handleBack}
      onRenameChat={handleRenameChat}
      onShareResponse={handleShareResponse}
      onDeleteChat={handleDeleteChat}
    />
  );
}

function DeleteChatConfirmRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.DELETE_CHAT_CONFIRM>): React.JSX.Element {
  const { deleteConversation } = useConversations();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleConfirmDelete = useCallback(async () => {
    await deleteConversation(route.params.conversationId);
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [deleteConversation, navigation, route.params.conversationId]);

  return (
    <DeleteChatConfirmScreen
      onBack={handleBack}
      onClose={handleBack}
      onConfirmDelete={handleConfirmDelete}
    />
  );
}

function FreeMessagesRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.FREE_MESSAGES>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleExplorePremium = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.PREMIUM);
  }, [navigation]);

  return (
    <FreeMessagesScreen
      mode={route.params?.mode ?? 'allowance'}
      onBack={handleBack}
      onClose={handleBack}
      onContinueFree={handleBack}
      onExplorePremium={handleExplorePremium}
    />
  );
}

function PremiumRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.PREMIUM>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleContinuePlan = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.SUBSCRIPTION_REVIEW);
  }, [navigation]);

  return (
    <PremiumScreen
      initialPlan={route.params?.initialPlan ?? 'yearly'}
      onBack={handleBack}
      onClose={handleBack}
      onContinuePlan={handleContinuePlan}
    />
  );
}

function SubscriptionReviewRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.SUBSCRIPTION_REVIEW>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleDone = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HOME);
  }, [navigation]);

  return (
    <SubscriptionReviewScreen
      onBack={handleBack}
      onClose={handleBack}
      onDone={handleDone}
      onReviewPlans={handleBack}
    />
  );
}

function SettingsRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.SETTINGS>): React.JSX.Element {
  const { user, signOut } = useAuth();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleOpenSubscription = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.PREMIUM);
  }, [navigation]);

  const handleSignIn = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.SIGN_IN);
  }, [navigation]);

  const handleDeleteAllChats = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.DELETE_ALL_CHATS_CONFIRM);
  }, [navigation]);

  const handleDeleteAccount = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.DELETE_ACCOUNT_CONFIRM);
  }, [navigation]);

  const handleAbout = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.ABOUT);
  }, [navigation]);

  const handlePrivacy = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.PRIVACY_DATA);
  }, [navigation]);

  const handleFeedback = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.HELP_FEEDBACK);
  }, [navigation]);

  const handleTellFriend = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.TELL_FRIEND);
  }, [navigation]);

  return (
    <SettingsScreen
      userName={user.displayName}
      isGuest={user.isGuest}
      onBack={handleBack}
      onSignIn={handleSignIn}
      onOpenSubscription={handleOpenSubscription}
      onOpenPrivacy={handlePrivacy}
      onOpenAbout={handleAbout}
      onTellFriend={handleTellFriend}
      onOpenFeedback={handleFeedback}
      onDeleteAllChats={handleDeleteAllChats}
      onDeleteAccount={handleDeleteAccount}
      onLogOut={signOut}
    />
  );
}

function DeleteAllChatsConfirmRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.DELETE_ALL_CHATS_CONFIRM>): React.JSX.Element {
  const { deleteAllConversations } = useConversations();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleConfirm = useCallback(async () => {
    await deleteAllConversations();
    navigation.navigate(ROUTE_NAMES.HISTORY);
  }, [deleteAllConversations, navigation]);

  return (
    <DeleteAllChatsConfirmScreen
      onBack={handleBack}
      onClose={handleBack}
      onConfirmDeleteAll={handleConfirm}
    />
  );
}

function DeleteAccountConfirmRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.DELETE_ACCOUNT_CONFIRM>): React.JSX.Element {
  const { deleteAllConversations } = useConversations();
  const { deleteAccount } = useAuth();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleConfirm = useCallback(async () => {
    await deleteAllConversations();
    await deleteAccount();
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTE_NAMES.WELCOME }],
    });
  }, [deleteAccount, deleteAllConversations, navigation]);

  return (
    <DeleteAccountConfirmScreen
      onBack={handleBack}
      onClose={handleBack}
      onConfirmDeleteAccount={handleConfirm}
    />
  );
}

function AboutRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.ABOUT>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handlePrivacyData = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.PRIVACY_DATA);
  }, [navigation]);

  return <AboutScreen onBack={handleBack} onOpenPrivacyData={handlePrivacyData} />;
}

function PrivacyDataRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.PRIVACY_DATA>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleDeleteAllChats = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.DELETE_ALL_CHATS_CONFIRM);
  }, [navigation]);

  const handleDeleteAccount = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.DELETE_ACCOUNT_CONFIRM);
  }, [navigation]);

  const handleBackToSettings = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.SETTINGS);
  }, [navigation]);

  return (
    <PrivacyDataScreen
      onBack={handleBack}
      onDeleteAllChats={handleDeleteAllChats}
      onDeleteAccount={handleDeleteAccount}
      onBackToSettings={handleBackToSettings}
    />
  );
}

function HelpFeedbackRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.HELP_FEEDBACK>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleReportProblem = useCallback(() => {
    navigation.navigate(ROUTE_NAMES.REPORT_RESPONSE);
  }, [navigation]);

  return (
    <HelpFeedbackScreen
      onBack={handleBack}
      onReportProblem={handleReportProblem}
    />
  );
}

function TellFriendRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.TELL_FRIEND>): React.JSX.Element {
  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return <TellFriendScreen onBack={handleBack} onClose={handleBack} />;
}

function SignInRoute({
  navigation,
}: RootStackScreenProps<typeof ROUTE_NAMES.SIGN_IN>): React.JSX.Element {
  const { signInWithGoogle, continueAsGuest } = useAuth();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleGoogle = useCallback(async () => {
    await signInWithGoogle();
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTE_NAMES.HOME }],
    });
  }, [navigation, signInWithGoogle]);

  const handleGuest = useCallback(async () => {
    await continueAsGuest();
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTE_NAMES.HOME }],
    });
  }, [continueAsGuest, navigation]);

  return (
    <SignInScreen
      onBack={handleBack}
      onClose={handleBack}
      onContinueWithGoogle={handleGoogle}
      onContinueAsGuest={handleGuest}
    />
  );
}

function RenameChatRoute({
  navigation,
  route,
}: RootStackScreenProps<typeof ROUTE_NAMES.RENAME_CHAT>): React.JSX.Element {
  const { renameConversation } = useConversations();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSaveTitle = useCallback(
    async (newTitle: string) => {
      await renameConversation(route.params.conversationId, newTitle);
      navigation.navigate(ROUTE_NAMES.HISTORY);
    },
    [navigation, renameConversation, route.params.conversationId],
  );

  return (
    <RenameChatScreen
      initialTitle={route.params.currentTitle}
      onBack={handleBack}
      onSaveTitle={handleSaveTitle}
    />
  );
}

const MODAL_SCREEN_OPTIONS = {
  presentation: 'modal' as const,
};

export function RootNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName={ROUTE_NAMES.LAUNCH}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        animationDuration: 260,
        contentStyle: { backgroundColor: colors.background.gradientBottom },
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
      <Stack.Screen name={ROUTE_NAMES.TEXT_CHAT} component={TextChatRoute} />
      <Stack.Screen
        name={ROUTE_NAMES.ATTACHMENTS}
        component={AttachmentsRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.MODEL_SELECTOR}
        component={ModelSelectorRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.VOICE_DICTATION}
        component={VoiceDictationRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.SHARE_RESPONSE}
        component={ShareResponseRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.REPORT_RESPONSE}
        component={ReportResponseRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen name={ROUTE_NAMES.HISTORY} component={HistoryRoute} />
      <Stack.Screen
        name={ROUTE_NAMES.CONVERSATION_OPTIONS}
        component={ConversationOptionsRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.RENAME_CHAT}
        component={RenameChatRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.DELETE_CHAT_CONFIRM}
        component={DeleteChatConfirmRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.FREE_MESSAGES}
        component={FreeMessagesRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.PREMIUM}
        component={PremiumRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.SUBSCRIPTION_REVIEW}
        component={SubscriptionReviewRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen name={ROUTE_NAMES.SETTINGS} component={SettingsRoute} />
      <Stack.Screen
        name={ROUTE_NAMES.SIGN_IN}
        component={SignInRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.DELETE_ALL_CHATS_CONFIRM}
        component={DeleteAllChatsConfirmRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen
        name={ROUTE_NAMES.DELETE_ACCOUNT_CONFIRM}
        component={DeleteAccountConfirmRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
      <Stack.Screen name={ROUTE_NAMES.ABOUT} component={AboutRoute} />
      <Stack.Screen
        name={ROUTE_NAMES.PRIVACY_DATA}
        component={PrivacyDataRoute}
      />
      <Stack.Screen
        name={ROUTE_NAMES.HELP_FEEDBACK}
        component={HelpFeedbackRoute}
      />
      <Stack.Screen
        name={ROUTE_NAMES.TELL_FRIEND}
        component={TellFriendRoute}
        options={MODAL_SCREEN_OPTIONS}
      />
    </Stack.Navigator>
  );
}
