import { Stack } from 'expo-router';
import { ThemeProvider, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="watch"
            options={{
              headerShown: false,
              presentation: 'card',
              animation: 'slide_from_bottom'
            }}
          />
          <Stack.Screen
            name="search"
            options={{
              headerShown: false,
              presentation: 'card'
            }}
          />
          <Stack.Screen
            name="channel"
            options={{
              headerShown: false,
              presentation: 'card'
            }}
          />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}