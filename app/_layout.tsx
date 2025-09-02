// app/_layout.tsx
import Colors from '@/constants/Colors';
import { Toasts } from '@backpackapp-io/react-native-toast';
import { ClerkProvider, useAuth } from '@clerk/clerk-expo';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import "./global.css";

import { SafeAreaProvider } from 'react-native-safe-area-context';

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

const CLERK_PUBLISHABLE_KEY = process.env.CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {



  // Clerk token cache
  const tokenCache = {
    async getToken(key: string) {
      try {
        return await SecureStore.getItemAsync(key);
      } catch {
        return null;
      }
    },
    async saveToken(key: string, value: string) {
      try {
        await SecureStore.setItemAsync(key, value);
      } catch { }
    },
  };
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} tokenCache={tokenCache}>
      <RootLayoutNav />
    </ClerkProvider>
  );
}

function RootLayoutNav() {
  const segments = useSegments()
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);


  const { isLoaded, isSignedIn } = useAuth()

  useEffect(() => {
    console.log(isSignedIn, "isSignedIn")
    if (!isLoaded) return
    const inAuthGroup = segments[0] === "(authenticated)"
    if (isSignedIn && !inAuthGroup) {
      console.log("User is signed in, redirecting to home");
      router.replace('/(authenticated)/(tabs)/home')
    } else if (!isSignedIn) {
      console.log("User is not signed in, redirecting to index");
      router.replace('/')
    }
  }, [isSignedIn])
  const router = useRouter()
  if (!loaded || !isLoaded) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

      <Text>Loading...</Text>
    </View>
  }
  return <SafeAreaProvider>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="dark" translucent />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="signup"
          options={{
            title: "",
            headerBackTitle: "",
            headerShadowVisible: false,
            headerStyle: { backgroundColor: Colors.background },
          }}
        />
        <Stack.Screen
          name="login"
          options={{
            title: "",
            headerBackTitle: "",
            headerShadowVisible: false,
            headerStyle: { backgroundColor: Colors.background },
            headerRight: () => {

              return (
                <TouchableOpacity onPress={() => router.push('/help')}>
                  <Ionicons name="help-circle-outline" size={24} color={Colors.dark} />
                </TouchableOpacity>
              );
            },
          }}
        />
        <Stack.Screen
          name="help"
          options={{
            title: "Help",
            headerShadowVisible: false,
            presentation: "modal",
          }}
        />

        <Stack.Screen
          name="verify/[email]"
          options={{
            title: "",
            headerBackTitle: "",
            headerShadowVisible: false,
            headerStyle: { backgroundColor: Colors.background },
          }}
        />
        <Stack.Screen
          name="(authenticated)/(tabs)"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <Toasts />
    </GestureHandlerRootView>
  </SafeAreaProvider>
}