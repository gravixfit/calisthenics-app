import React from 'react';
import { ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Button, Card, HeroCard, IconTile, Ring, Row, SectionTitle, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { Medallion } from '../components/Medallion';
import { streak, todayKey, useStore } from '../store';
import { programById } from '../data/programs';
import { exerciseById } from '../data/exercises';
import { foodById } from '../data/foods';
import { computeTargets } from '../nutrition';
import { colors, gold } from '../theme';

export type Tab = 'home' | 'workouts' | 'library' | 'nutrition' | 'profile';

export default function Home({ go, start }: { go: (t: Tab) => void; start: (programId: string, day: number) => void }) {
  const { state } = useStore();
  const p = state.profile!;
  const program = programById(state.programId ?? 'beginner_full');
  const dayIdx = (state.nextDay[program.id] ?? 0) % program.days.length;
  const day = program.days[dayIdx];
  const t = computeTargets(p);
  const today = todayKey();
  const totals = (state.food[today] ?? []).reduce(
    (a, e) => {
      const f = foodById(e.foodId);
      return f ? { kcal: a.kcal + (f.kcal * e.grams) / 100, p: a.p + (f.p * e.grams) / 100 } : a;
    },
    { kcal: 0, p: 0 },
  );
  const water = state.water[today] ?? 0;
  const trainedToday = state.workouts.some((w) => w.date === today);

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 6);
  const weekCount = state.workouts.filter((w) => w.date >= todayKey(weekAgo)).length;
  const sets = day.items.reduce((s, i) => s + i.sets, 0);
  const minutes = Math.round(day.items.reduce((s, i) => s + i.sets * (40 + i.rest), 0) / 60);

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'صباح الخير' : 'مساء الخير';

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <Row style={{ justifyContent: 'space-between' }}>
        <View>
          <T muted size={14}>{greet}</T>
          <T weight="black" size={28} style={{ lineHeight: 40 }}>{p.name}</T>
        </View>
        <LinearGradient colors={gold} style={{ width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }}>
          <T weight="black" size={20} center style={{ color: colors.onPrimary }}>{p.name.slice(0, 1)}</T>
        </LinearGradient>
      </Row>

      <HeroCard>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1, gap: 6 }}>
            <Row>
              <Badge label={trainedToday ? '✓ تمرّنت اليوم' : 'تمرين اليوم'} tone="gold" />
            </Row>
            <T weight="black" size={30} style={{ lineHeight: 42 }}>{day.title}</T>
            <T muted size={14}>{program.name}</T>
          </View>
          <View style={{ marginTop: -6, marginLeft: -8 }}>
            <Medallion size={118} />
          </View>
        </Row>
        <Row gap={18} style={{ marginVertical: 4 }}>
          <Meta icon="bar" text={`${day.items.length} تمارين`} />
          <Meta icon="bolt" text={`${sets} مجموعة`} />
          <Meta icon="clock" text={`~${minutes} د`} />
        </Row>
        <View style={{ gap: 2, marginBottom: 6 }}>
          {day.items.slice(0, 3).map((it) => (
            <Row key={it.exerciseId} style={{ justifyContent: 'space-between' }}>
              <T size={14} style={{ opacity: 0.85 }}>{exerciseById(it.exerciseId).name}</T>
              <T muted size={13}>{it.sets} × {it.reps}</T>
            </Row>
          ))}
          {day.items.length > 3 && <T muted size={13}>+ {day.items.length - 3} تمارين أخرى</T>}
        </View>
        <Button title="ابدأ التمرين" icon="play" onPress={() => start(program.id, dayIdx)} />
      </HeroCard>

      <Row gap={10}>
        <Stat icon="flame" value={streak(state.workouts)} label="أيام متتالية" />
        <Stat icon="calendar" value={weekCount} label="هذا الأسبوع" />
        <Stat icon="trophy" value={state.workouts.length} label="المجموع" />
      </Row>

      <SectionTitle>حلقات اليوم</SectionTitle>
      <Card onPress={() => go('nutrition')}>
        <Row gap={18}>
          <Ring size={150} stroke={16} value={totals.kcal} max={t.calories} colorsFrom={[gold[0], gold[2]]}>
            <Ring size={110} stroke={14} value={totals.p} max={t.protein} colorsFrom={['#B9D7FF', '#3E7BDB']}>
              <Ring size={74} stroke={12} value={water} max={t.water} colorsFrom={['#A6E7FF', '#1E9BD7']} />
            </Ring>
          </Ring>
          <View style={{ flex: 1, gap: 12 }}>
            <Legend color={colors.primary} label="السعرات" value={`${Math.round(totals.kcal)} / ${t.calories}`} />
            <Legend color={colors.protein} label="البروتين" value={`${Math.round(totals.p)} / ${t.protein} غ`} />
            <Legend color={colors.water} label="الماء" value={`${(water / 1000).toFixed(1)} / ${(t.water / 1000).toFixed(1)} ل`} />
          </View>
        </Row>
      </Card>

      <Card onPress={() => go('library')}>
        <Row gap={14}>
          <IconTile icon="book" />
          <View style={{ flex: 1 }}>
            <T weight="bold" size={16}>مكتبة التمارين</T>
            <T muted size={13}>36 تمرين بخطوات أداء مفصّلة</T>
          </View>
          <Icon name="next" color={colors.muted} />
        </Row>
      </Card>
    </ScrollView>
  );
}

function Meta({ icon, text }: { icon: 'bar' | 'bolt' | 'clock'; text: string }) {
  return (
    <Row gap={6}>
      <Icon name={icon} size={16} color={colors.accent} />
      <T size={13} weight="semibold">{text}</T>
    </Row>
  );
}

function Stat({ icon, value, label }: { icon: 'flame' | 'calendar' | 'trophy'; value: number; label: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'flex-end', padding: 14, gap: 6 }}>
      <IconTile icon={icon} size={34} tone="glass" />
      <T weight="black" size={24} style={{ lineHeight: 32 }}>{value}</T>
      <T muted size={12}>{label}</T>
    </Card>
  );
}

function Legend({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <View>
      <Row gap={6}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
        <T muted size={12}>{label}</T>
      </Row>
      <T weight="bold" size={15}>{value}</T>
    </View>
  );
}
