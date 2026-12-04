import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  useFonts, Cairo_400Regular, Cairo_500Medium, Cairo_600SemiBold, Cairo_700Bold, Cairo_900Black,
} from '@expo-google-fonts/cairo';
import { StoreProvider, useStore } from './src/store';
import Onboarding from './src/screens/Onboarding';
import Home, { Tab } from './src/screens/Home';
import Workouts from './src/screens/Workouts';
import Session from './src/screens/Session';
import Library from './src/screens/Library';
import Nutrition from './src/screens/Nutrition';
import Profile from './src/screens/Profile';
import { Backdrop, Press } from './src/components/ui';
import { Icon, IconName } from './src/components/Icon';
import { colors, font, gold, shadow } from './src/theme';

const TABS: { key: Tab; label: string; icon: IconName }[] = [
  { key: 'home', label: 'الرئيسية', icon: 'home' },
  { key: 'workouts', label: 'البرامج', icon: 'bar' },
  { key: 'library', label: 'التمارين', icon: 'book' },
  { key: 'nutrition', label: 'التغذية', icon: 'food' },
  { key: 'profile', label: 'ملفي', icon: 'user' },
];

function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabWrap, { bottom: Math.max(insets.bottom, 12) }]} pointerEvents="box-none">
      <View style={[styles.tabBar, shadow]}>
        {TABS.map((t) => {
          const active = t.key === tab;
          return (
            <Press key={t.key} onPress={() => setTab(t.key)} style={styles.tabItem}>
              {active ? (
                <LinearGradient colors={gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.tabActive}>
                  <Icon name={t.icon} size={20} color={colors.onPrimary} stroke={2.3} />
                </LinearGradient>
              ) : (
                <View style={styles.tabIdle}>
                  <Icon name={t.icon} size={20} color={colors.muted} />
                </View>
              )}
              <Text style={[styles.tabLabel, active && { color: colors.accent, fontFamily: font.bold }]}>{t.label}</Text>
            </Press>
          );
        })}
      </View>
    </View>
  );
}

function Root() {
  const { state } = useStore();
  const [tab, setTab] = useState<Tab>('home');
  const [session, setSession] = useState<{ programId: string; day: number } | null>(null);

  if (!state.profile) return <Onboarding />;
  if (session) return <Session programId={session.programId} dayIndex={session.day} onExit={() => setSession(null)} />;

  const start = (programId: string, day: number) => setSession({ programId, day });

  return (
    <View style={{ flex: 1 }}>
      {tab === 'home' && <Home go={setTab} start={start} />}
      {tab === 'workouts' && <Workouts start={start} />}
      {tab === 'library' && <Library />}
      {tab === 'nutrition' && <Nutrition />}
      {tab === 'profile' && <Profile />}
      <TabBar tab={tab} setTab={setTab} />
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ Cairo_400Regular, Cairo_500Medium, Cairo_600SemiBold, Cairo_700Bold, Cairo_900Black });
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Backdrop />
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
          <StatusBar style="light" />
          {loaded && (
            <StoreProvider>
              <Root />
            </StoreProvider>
          )}
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabWrap: { position: 'absolute', left: 14, right: 14 },
  tabBar: {
    flexDirection: 'row-reverse', backgroundColor: 'rgba(14, 28, 54, 0.94)', borderRadius: 30, paddingVertical: 8,
    paddingHorizontal: 6, borderWidth: 1, borderColor: 'rgba(212,175,55,0.22)',
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 2 },
  tabActive: { width: 42, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  tabIdle: { width: 42, height: 34, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11, color: colors.muted, fontFamily: font.medium },
});
