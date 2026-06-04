import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useContext, useEffect } from 'react';

import { AuthContext, AuthProvider } from '../contexts/AuthContext';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const auth = useContext(AuthContext);

  const router = useRouter();
  const segments = useSegments();
  const rootNav = useRootNavigationState();

  if (!auth) {
    return null;
  }

  const { isLoggedIn, loading } = auth;

  useEffect(() => {
    if (loading) return;
    
    // Wait for navigation to be ready (critical for both web and mobile)
    if (!rootNav?.key) return;

    const inAuthGroup = segments[0] === 'auth';

    // 🔐 LOGIC YA NAVIGATION
    if (isLoggedIn && inAuthGroup) {
      router.replace('/(tabs)');
    } 
    else if (!isLoggedIn && !inAuthGroup) {
      router.replace('/auth/login');
    }

    SplashScreen.hideAsync().catch(() => {
      // Splash screen might not exist on web, ignore error
    });
  }, [isLoggedIn, loading, segments, rootNav?.key]);

  if (loading) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <Stack.Screen name="(tabs)" />
      ) : (
        <Stack.Screen name="auth" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}