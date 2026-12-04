import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Card, Progress, Row, SectionTitle, T } from '../components/ui';
import { streak, todayKey, useStore } from '../store';
import { programById } from '../data/programs';
import { exerciseById } from '../data/exercises';
import { foodById } from '../data/foods';
import { computeTargets } from '../nutrition';
import { colors } from '../theme';

export type Tab = 'home' | 'workouts' | 'library' | 'nutrition' | 'profile';

export default function Home({ go, start }: { go: (t: Tab) => void; start: (programId: string, day: number) => void }) {
  const { state } = useStore();
  const p = state.profile!;
  const program = programById(state.programId ?? 'beginner_full');
  const dayIdx = (state.nextDay[program.id] ?? 0) % program.days.length;
  const day = program.days[dayIdx];
  const t = computeTargets(p);
  const today = todayKey();
  const eaten = (state.food[today] ?? []).reduce((sum, e) => {
    const f = foodById(e.foodId);
    return f ? sum + (f.kcal * e.grams) / 100 : sum;
  }, 0);
  const water = state.water[today] ?? 0;
  const trainedToday = state.workouts.some((w) => w.date === today);

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 6);
  const weekCount = state.workouts.filter((w) => w.date >= todayKey(weekAgo)).length;

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'صباح الخير' : 'مساء الخير';

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
      <View style={{ gap: 4 }}>
        <T muted>{greet}</T>
        <T size={26} bold>{p.name} 👋</T>
      </View>

      <Row gap={10}>
        <Stat label="أيام متتالية" value={`🔥 ${streak(state.workouts)}`} />
        <Stat label="هذا الأسبوع" value={`${weekCount}`} />
        <Stat label="مجموع التمارين" value={`${state.workouts.length}`} />
      </Row>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold size={18}>تمرين اليوم</T>
          {trainedToday && <T style={{ color: colors.primary }}>✓ تمرنت اليوم</T>}
        </Row>
        <T muted>{program.name} — {day.title}</T>
        <View style={{ gap: 4, marginVertical: 4 }}>
          {day.items.map((it) => (
            <Row key={it.exerciseId} style={{ justifyContent: 'space-between' }}>
              <T>{exerciseById(it.exerciseId).name}</T>
              <T muted>{it.sets} × {it.reps}</T>
            </Row>
          ))}
        </View>
        <Button title="ابدأ التمرين" onPress={() => start(program.id, dayIdx)} />
      </Card>

      <SectionTitle>تغذية اليوم</SectionTitle>
      <Card onPress={() => go('nutrition')}>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold>السعرات</T>
          <T muted>{Math.round(eaten)} / {t.calories}</T>
        </Row>
        <Progress value={eaten} max={t.calories} />
        <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
          <T bold>الماء</T>
          <T muted>{(water / 1000).toFixed(2)} / {(t.water / 1000).toFixed(1)} لتر</T>
        </Row>
        <Progress value={water} max={t.water} color={colors.water} />
      </Card>

      <Card onPress={() => go('library')}>
        <T bold>📚 مكتبة التمارين</T>
        <T muted>تعلّم الأداء الصحيح لأكثر من 35 تمرين بوزن الجسم</T>
      </Card>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', padding: 12, gap: 2 }}>
      <T bold size={20} center>{value}</T>
      <T muted size={12} center>{label}</T>
    </Card>
  );
}
