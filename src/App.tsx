import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './navigation';
import { colors, ThemeProvider } from './theme';

const APP_NAVIGATION_THEME = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: colors.tokens.accent,
    background: colors.background.gradientBottom,
    card: colors.tokens.cardBg,
    text: colors.tokens.textPrimary,
    border: colors.tokens.cardBorder,
    notification: colors.tokens.accent,
  },
};

export function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ThemeProvider>
          <StatusBar barStyle="light-content" />
          <NavigationContainer theme={APP_NAVIGATION_THEME}>
            <RootNavigator />
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;
