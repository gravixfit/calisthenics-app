import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { Card, T } from '../components/ui';
import { Medallion } from '../components/Medallion';
import { ProfileForm } from '../components/ProfileForm';
import { useStore, todayKey } from '../store';
import { PROGRAMS } from '../data/programs';
import { colors } from '../theme';

export default function Onboarding() {
  const { update } = useStore();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 48 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', gap: 4, marginTop: 8 }}>
          <Medallion size={170} />
          <T weight="black" size={44} center style={{ letterSpacing: 6, color: colors.accent, lineHeight: 56 }}>GRAVIX</T>
          <T weight="bold" size={20} center>تحدَّ الجاذبية</T>
          <T muted size={14} center style={{ maxWidth: 320 }}>
            نجهز لك برنامج تمارين بوزن الجسم وخطة تغذية على مقاسك. بياناتك تبقى على جهازك فقط.
          </T>
        </View>
        <Card>
          <ProfileForm
            saveLabel="ابدأ رحلتي"
            onSave={(p) =>
              update((s) => ({
                ...s,
                profile: p,
                programId: PROGRAMS.find((x) => x.level === p.level)?.id ?? PROGRAMS[0].id,
                weights: [{ date: todayKey(), kg: p.weight }],
              }))
            }
          />
        </Card>
        <T muted size={11} center>
          تنبيه: التطبيق لأغراض تثقيفية ولا يغني عن استشارة الطبيب أو أخصائي التغذية.
        </T>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
