import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { T } from '../components/ui';
import { ProfileForm } from '../components/ProfileForm';
import { useStore, todayKey } from '../store';
import { PROGRAMS } from '../data/programs';
import { colors } from '../theme';

export default function Onboarding() {
  const { update } = useStore();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }} keyboardShouldPersistTaps="handled">
        <View style={{ gap: 8, marginTop: 12 }}>
          <T size={30} bold>أهلاً بك 💪</T>
          <T muted size={16}>
            خلنا نجهز لك برنامج تمارين بوزن الجسم وخطة تغذية تناسب هدفك. البيانات تبقى على جهازك فقط.
          </T>
        </View>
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
        <T muted size={12} style={{ color: colors.muted }}>
          تنبيه: هذا التطبيق لأغراض تثقيفية ولا يغني عن استشارة الطبيب أو أخصائي التغذية، خصوصاً إذا كان لديك إصابات أو أمراض مزمنة.
        </T>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
