import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { Button, Card, Input, Row, SectionTitle, T } from '../components/ui';
import { ProfileForm } from '../components/ProfileForm';
import { ACTIVITY, computeTargets, GOAL_LABEL } from '../nutrition';
import { LEVEL_LABEL } from '../data/exercises';
import { todayKey, useStore } from '../store';
import { colors } from '../theme';

export default function Profile() {
  const { state, update, reset } = useStore();
  const p = state.profile!;
  const t = computeTargets(p);
  const [editing, setEditing] = useState(false);
  const [kg, setKg] = useState('');
  const bmi = p.weight / (p.height / 100) ** 2;

  const logWeight = () => {
    const w = Number(kg.replace(',', '.'));
    if (!(w >= 30 && w <= 250)) return Alert.alert('تنبيه', 'أدخل وزناً صحيحاً.');
    const date = todayKey();
    update((s) => ({
      ...s,
      profile: { ...s.profile!, weight: w },
      weights: [...s.weights.filter((x) => x.date !== date), { date, kg: w }].sort((a, b) => a.date.localeCompare(b.date)),
    }));
    setKg('');
  };

  const first = state.weights[0]?.kg;
  const change = first ? p.weight - first : 0;

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
      <T size={26} bold>ملفي</T>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold size={20}>{p.name}</T>
          <Pressable onPress={() => setEditing(true)}><T style={{ color: colors.primary }}>تعديل</T></Pressable>
        </Row>
        <T muted>{p.gender === 'm' ? 'ذكر' : 'أنثى'} · {p.age} سنة · {p.height} سم · {p.weight} كغ</T>
        <T muted>الهدف: {GOAL_LABEL[p.goal]} · المستوى: {LEVEL_LABEL[p.level]}</T>
        <T muted>النشاط: {ACTIVITY[p.activity].label}</T>
        <T muted>مؤشر كتلة الجسم: {bmi.toFixed(1)}</T>
      </Card>

      <SectionTitle>أهدافك اليومية</SectionTitle>
      <Row gap={10}>
        <Box label="سعرة" value={t.calories} />
        <Box label="بروتين غ" value={t.protein} color={colors.protein} />
        <Box label="كارب غ" value={t.carbs} color={colors.carbs} />
        <Box label="دهون غ" value={t.fat} color={colors.fat} />
      </Row>
      <T muted size={12}>محسوبة بمعادلة Mifflin-St Jeor حسب نشاطك وهدفك. تتحدث تلقائياً عند تسجيل وزن جديد.</T>

      <SectionTitle>تتبع الوزن</SectionTitle>
      <Card>
        <Row>
          <View style={{ flex: 1 }}>
            <Input value={kg} onChangeText={setKg} keyboardType="decimal-pad" placeholder="وزن اليوم (كغ)" />
          </View>
          <Button title="حفظ" onPress={logWeight} />
        </Row>
        {state.weights.length > 1 && (
          <T style={{ color: change <= 0 ? colors.primary : colors.accent }}>
            التغير منذ البداية: {change > 0 ? '+' : ''}{change.toFixed(1)} كغ
          </T>
        )}
        {[...state.weights].reverse().slice(0, 10).map((w) => (
          <Row key={w.date} style={{ justifyContent: 'space-between' }}>
            <T muted>{w.date}</T>
            <T>{w.kg} كغ</T>
          </Row>
        ))}
      </Card>

      <SectionTitle>الخصوصية</SectionTitle>
      <Card>
        <T muted>جميع بياناتك محفوظة على جهازك فقط. لا نجمع ولا نرسل أي معلومات شخصية.</T>
        <T muted size={12}>
          هذا التطبيق لأغراض تثقيفية ولا يغني عن استشارة الطبيب. توقف عن التمرين إذا شعرت بألم أو دوخة.
        </T>
      </Card>
      <Button
        title="حذف جميع البيانات"
        variant="danger"
        onPress={() =>
          Alert.alert('حذف جميع البيانات؟', 'سيتم حذف ملفك وسجل التمارين والتغذية نهائياً.', [
            { text: 'إلغاء', style: 'cancel' },
            { text: 'حذف', style: 'destructive', onPress: reset },
          ])
        }
      />

      <Modal visible={editing} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setEditing(false)}>
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }} keyboardShouldPersistTaps="handled">
            <Row style={{ justifyContent: 'space-between' }}>
              <T size={22} bold>تعديل الملف</T>
              <Pressable onPress={() => setEditing(false)}><T style={{ color: colors.primary }}>إغلاق</T></Pressable>
            </Row>
            <ProfileForm
              initial={p}
              saveLabel="حفظ"
              onSave={(np) => {
                update((s) => ({ ...s, profile: np }));
                setEditing(false);
              }}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}

function Box({ label, value, color = colors.primary }: { label: string; value: number; color?: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', padding: 10, gap: 2 }}>
      <T bold size={18} center style={{ color }}>{value}</T>
      <T muted size={11} center>{label}</T>
    </Card>
  );
}
