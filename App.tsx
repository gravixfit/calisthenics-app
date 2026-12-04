import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StoreProvider, useStore } from './src/store';
import Onboarding from './src/screens/Onboarding';
import Home, { Tab } from './src/screens/Home';
import Workouts from './src/screens/Workouts';
import Session from './src/screens/Session';
import Library from './src/screens/Library';
import Nutrition from './src/screens/Nutrition';
import Profile from './src/screens/Profile';
import { colors } from './src/theme';

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: 'home', label: 'الرئيسية', icon: '🏠' },
  { key: 'workouts', label: 'البرامج', icon: '💪' },
  { key: 'library', label: 'التمارين', icon: '📚' },
  { key: 'nutrition', label: 'التغذية', icon: '🥗' },
  { key: 'profile', label: 'ملفي', icon: '👤' },
];

function Root() {
  const { state } = useStore();
  const [tab, setTab] = useState<Tab>('home');
  const [session, setSession] = useState<{ programId: string; day: number } | null>(null);

  if (!state.profile) return <Onboarding />;

  if (session) {
    return <Session programId={session.programId} dayIndex={session.day} onExit={() => setSession(null)} />;
  }

  const start = (programId: string, day: number) => setSession({ programId, day });

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {tab === 'home' && <Home go={setTab} start={start} />}
        {tab === 'workouts' && <Workouts start={start} />}
        {tab === 'library' && <Library />}
        {tab === 'nutrition' && <Nutrition />}
        {tab === 'profile' && <Profile />}
      </View>
      <View
        style={{
          flexDirection: 'row-reverse', borderTopWidth: 1, borderColor: colors.border,
          backgroundColor: colors.card, paddingTop: 8, paddingBottom: 4,
        }}
      >
        {TABS.map((t) => {
          const active = t.key === tab;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={{ flex: 1, alignItems: 'center', gap: 2, opacity: active ? 1 : 0.55 }}
            >
              <Text style={{ fontSize: 22 }}>{t.icon}</Text>
              <Text style={{ fontSize: 11, color: active ? colors.primary : colors.text, fontWeight: active ? '700' : '400' }}>
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
        <StatusBar style="light" />
        <StoreProvider>
          <Root />
        </StoreProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
