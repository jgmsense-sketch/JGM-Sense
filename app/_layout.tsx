import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import LoadingScreen from '../components/LoadingScreen'; // Make sure this path points to your component

// Prevent the splash screen from auto-hiding until we clear it
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  initialRouteName: '(auth)', 
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const isLoggedIn = false;
  
  // New states to manage Oinky's custom loading lifecycle
  const [isNativeReady, setIsNativeReady] = useState(false);
  const [isCustomLoading, setIsCustomLoading] = useState(true);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      // 1. Hide the native white/blank splash screen instantly so Oinky can show up
      await SplashScreen.hideAsync();
      setIsNativeReady(true);
    };

    initApp();
  }, []);

  const handleLoadingComplete = () => {
    setIsCustomLoading(false);
  };

  useEffect(() => {
    if (!isCustomLoading && !hasNavigated) {
      setHasNavigated(true);

      if (!isLoggedIn) {
        router.replace('/(auth)');
      } else {
        router.replace('/(tabs)/dashboard');
      }
    }
  }, [isCustomLoading, hasNavigated, isLoggedIn, router]);

  // 1. Block rendering until the native splash is hidden to prevent flickering
  if (!isNativeReady) {
    return null; 
  }

  // 2. Render Oinky's loading screen until the timer finishes
  if (isCustomLoading) {
    return <LoadingScreen onLayoutComplete={handleLoadingComplete} />;
  }

  // 3. Render your actual app navigation tree with Swipe Gestures enabled
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,          // Enables swipe-to-go-back gesture
          gestureDirection: 'horizontal', // Left-to-right edge swipe
          animation: 'slide_from_right',  // Smooth sliding transition for iOS & Android
        }}
      >
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}