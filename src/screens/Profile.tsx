import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Card, HeroCard, IconButton, IconTile, Input, Press, Row, ScreenTitle, SectionTitle, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { ProfileForm } from '../components/ProfileForm';
import { ACTIVITY, computeTargets, GOAL_LABEL } from '../nutrition';
import { LEVEL_LABEL } from '../data/exercises';
import { todayKey, useStore } from '../store';
import { colors, gold } from '../theme';

export default function Profile() {
  const { state, update, reset } = useStore();
  const p = state.profile!;
  const t = computeTargets(p);
  const [editing, setEditing] = useState(false);
  const [kg, setKg] = useState('');
  const bmi = p.weight / (p.height / 100) ** 2;

  const logWeight = () => {
    const w = Number(kg.replace(',', '.'));
    if (!(w >= 30 && w <= 250)) return;
    const date = todayKey();
    update((s) => ({
      ...s,
      profile: { ...s.profile!, weight: w },
      weights: [...s.weights.filter((x) => x.date !== date), { date, kg: w }].sort((a, b) => a.date.localeCompare(b.date)),
    }));
    setKg('');
  };

  const confirmReset = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('حذف جميع البيانات نهائياً؟')) reset();
      return;
    }
    Alert.alert('حذف جميع البيانات؟', 'سيتم حذف ملفك وسجل التمارين والتغذية نهائياً.', [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'حذف', style: 'destructive', onPress: reset },
    ]);
  };

  const first = state.weights[0]?.kg;
  const change = first ? p.weight - first : 0;
  const recent = [...state.weights].slice(-8);
  const minW = Math.min(...recent.map((w) => w.kg)) - 1;
  const maxW = Math.max(...recent.map((w) => w.kg)) + 1;

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="ملفي" />
      <HeroCard>
        <Row gap={14}>
          <LinearGradient colors={gold} style={{ width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' }}>
            <T weight="black" size={28} center style={{ color: colors.onPrimary, lineHeight: 38 }}>{p.name.slice(0, 1)}</T>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <T weight="black" size={22} style={{ lineHeight: 32 }}>{p.name}</T>
            <T muted size={13}>{GOAL_LABEL[p.goal]} · {LEVEL_LABEL[p.level]}</T>
          </View>
          <IconButton icon="user" onPress={() => setEditing(true)} size={40} />
        </Row>
        <Row gap={10} style={{ marginTop: 6 }}>
          <Fact v={`${p.age}`} l="سنة" />
          <Fact v={`${p.height}`} l="سم" />
          <Fact v={`${p.weight}`} l="كغ" />
          <Fact v={bmi.toFixed(1)} l="BMI" />
        </Row>
        <T muted size={12}>النشاط: {ACTIVITY[p.activity].label}</T>
      </HeroCard>

      <SectionTitle>أهدافك اليومية</SectionTitle>
      <Row gap={10}>
        <Box label="سعرة" value={t.calories} color={colors.primary} />
        <Box label="بروتين غ" value={t.protein} color={colors.protein} />
        <Box label="كارب غ" value={t.carbs} color={colors.carbs} />
        <Box label="دهون غ" value={t.fat} color={colors.fat} />
      </Row>

      <SectionTitle>تتبع الوزن</SectionTitle>
      <Card>
        <Row gap={10}>
          <View style={{ flex: 1 }}>
            <Input icon="scale" value={kg} onChangeText={setKg} keyboardType="decimal-pad" placeholder="وزن اليوم (كغ)" />
          </View>
          <Button title="حفظ" onPress={logWeight} />
        </Row>
        {recent.length > 1 && (
          <>
            <Row style={{ justifyContent: 'space-between' }}>
              <T muted size={12}>آخر {recent.length} قياسات</T>
              <T weight="bold" size={13} style={{ color: change <= 0 ? colors.water : colors.accent }}>
                {change > 0 ? '+' : ''}{change.toFixed(1)} كغ منذ البداية
              </T>
            </Row>
            <Row gap={6} style={{ height: 110, alignItems: 'flex-end' }}>
              {[...recent].reverse().map((w) => (
                <View key={w.date} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                  <T size={10} muted center>{w.kg}</T>
                  <LinearGradient colors={gold} style={{ width: '70%', borderRadius: 6, height: 12 + ((w.kg - minW) / (maxW - minW)) * 70 }} />
                </View>
              ))}
            </Row>
          </>
        )}
        {recent.length <= 1 && <T muted size={13}>سجّل وزنك كل أسبوع لتشوف تقدمك هنا.</T>}
      </Card>

      <Card>
        <Row gap={12}>
          <IconTile icon="info" size={38} tone="glass" />
          <View style={{ flex: 1 }}>
            <T weight="bold">خصوصيتك</T>
            <T muted size={12}>بياناتك محفوظة على جهازك فقط. التطبيق تثقيفي ولا يغني عن استشارة الطبيب.</T>
          </View>
        </Row>
      </Card>
      <Button title="حذف جميع البيانات" variant="danger" onPress={confirmReset} />

      <Modal visible={editing} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setEditing(false)}>
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }} keyboardShouldPersistTaps="handled">
            <Row style={{ justifyContent: 'space-between' }}>
              <T weight="black" size={24}>تعديل الملف</T>
              <Press onPress={() => setEditing(false)}><Icon name="close" color={colors.muted} /></Press>
            </Row>
            <ProfileForm initial={p} saveLabel="حفظ" onSave={(np) => { update((s) => ({ ...s, profile: np })); setEditing(false); }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}

function Fact({ v, l }: { v: string; l: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 14, paddingVertical: 8, alignItems: 'center' }}>
      <T weight="black" size={17} center>{v}</T>
      <T muted size={11} center>{l}</T>
    </View>
  );
}

function Box({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', padding: 12, gap: 0 }}>
      <T weight="black" size={18} center style={{ color }}>{value}</T>
      <T muted size={11} center>{label}</T>
    </Card>
  );
}
