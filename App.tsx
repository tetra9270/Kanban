import 'react-native-get-random-values';
import 'react-native-gesture-handler'; // Must be at top
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { store, persistor } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';

import { ThemeProvider } from './src/hooks/useTheme';
import { SplashScreen } from './src/components/SplashScreen';
import { useState } from 'react';

export default function App() {
  const [isSplashFinished, setSplashFinished] = useState(false);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ThemeProvider>
            <SafeAreaProvider>
              {!isSplashFinished ? (
                <SplashScreen onFinish={() => setSplashFinished(true)} />
              ) : (
                <>
                  <AppNavigator />
                  <StatusBar style="auto" />
                </>
              )}
            </SafeAreaProvider>
          </ThemeProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}
