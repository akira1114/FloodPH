import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../lib/store';
import { LoginScreen } from '../components/LoginScreen';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar style="light" />
        <Text style={styles.splashTitle}>Bacoor Flood Alert</Text>
        <Text style={styles.splashSubtitle}>Early Warning System</Text>
        <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 20 }} />
      </View>
    );
  }

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <StatusBar style="auto" />
        <LoginScreen onLoginSuccess={() => {}} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D9488',
  },
  splashTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  splashSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.8,
    marginTop: 8,
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
