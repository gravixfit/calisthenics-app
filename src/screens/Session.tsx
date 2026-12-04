import React, { useEffect, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, Vibration, View } from 'react-native';
import { Button, Card, Row, T } from '../components/ui';
import { ExerciseModal } from '../components/ExerciseModal';
import { programById } from '../data/programs';
import { Exercise, exerciseById } from '../data/exercises';
import { todayKey, useStore } from '../store';
import { colors } from '../theme';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Session({ programId, dayIndex, onExit }: { programId: string; dayIndex: number; onExit: () => void }) {
  const { update } = useStore();
  const program = programById(programId);
  const day = program.days[dayIndex];
  const [done, setDone] = useState<boolean[][]>(() => day.items.map((it) => Array(it.sets).fill(false)));
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(Date.now());
  const [restEnd, setRestEnd] = useState<number | null>(null);
  const [ex, setEx] = useState<Exercise | null>(null);
  const buzzed = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, []);

  const restLeft = restEnd ? Math.max(0, Math.ceil((restEnd - now) / 1000)) : 0;
  useEffect(() => {
    if (restEnd && restLeft === 0 && !buzzed.current) {
      buzzed.current = true;
      Vibration.vibrate(600);
      setRestEnd(null);
    }
  }, [restLeft, restEnd]);

  const toggle = (i: number, j: number) => {
    const nowDone = !done[i][j];
    setDone((d) => d.map((r, a) => (a === i ? r.map((v, b) => (b === j ? nowDone : v)) : r)));
    if (nowDone) {
      buzzed.current = false;
      setRestEnd(Date.now() + day.items[i].rest * 1000);
    }
  };

  const total = done.flat().length;
  const completed = done.flat().filter(Boolean).length;
  const elapsed = Math.floor((now - startedAt) / 1000);

  const finish = () => {
    if (completed === 0) {
      Alert.alert('لم تكمل أي مجموعة', 'هل تريد الخروج بدون حفظ؟', [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'خروج', style: 'destructive', onPress: onExit },
      ]);
      return;
    }
    update((s) => ({
      ...s,
      workouts: [...s.workouts, { date: todayKey(), programId, dayIndex, durationSec: elapsed, setsDone: completed }],
      nextDay: { ...s.nextDay, [programId]: (dayIndex + 1) % program.days.length },
    }));
    Alert.alert('أحسنت! 🎉', `أكملت ${completed} من ${total} مجموعة في ${fmt(elapsed)}.`);
    onExit();
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 20, paddingBottom: 10, gap: 6 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <T size={22} bold>{day.title}</T>
          <T size={18} style={{ fontVariant: ['tabular-nums'] }}>⏱ {fmt(elapsed)}</T>
        </Row>
        <T muted>{program.name} · {completed}/{total} مجموعة</T>
      </View>

      {restEnd && (
        <View style={{ marginHorizontal: 20, backgroundColor: colors.primaryDark, borderRadius: 14, padding: 14 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T bold size={18}>راحة: {fmt(restLeft)}</T>
            <Row>
              <Pressable onPress={() => setRestEnd((r) => (r ? r + 15000 : r))}><T bold>+15ث</T></Pressable>
              <Pressable onPress={() => setRestEnd(null)}><T bold>  تخطي</T></Pressable>
            </Row>
          </Row>
        </View>
      )}

      <ScrollView contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 40 }}>
        {day.items.map((it, i) => {
          const e = exerciseById(it.exerciseId);
          const allDone = done[i].every(Boolean);
          return (
            <Card key={i} style={allDone ? { borderColor: colors.primary } : undefined}>
              <Row style={{ justifyContent: 'space-between' }}>
                <T bold size={17} style={{ flex: 1 }}>{allDone ? '✅ ' : ''}{e.name}</T>
                <Pressable onPress={() => setEx(e)}><T style={{ color: colors.primary }}>طريقة الأداء</T></Pressable>
              </Row>
              <T muted>{it.sets} مجموعات × {it.reps} · راحة {it.rest}ث</T>
              <Row style={{ flexWrap: 'wrap', marginTop: 4 }}>
                {done[i].map((d, j) => (
                  <Pressable
                    key={j}
                    onPress={() => toggle(i, j)}
                    style={{
                      width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
                      backgroundColor: d ? colors.primary : colors.cardAlt, borderWidth: 1, borderColor: colors.border,
                    }}
                  >
                    <T bold center style={{ color: d ? colors.onPrimary : colors.text }}>{d ? '✓' : j + 1}</T>
                  </Pressable>
                ))}
              </Row>
            </Card>
          );
        })}
        <Button title="إنهاء وحفظ التمرين" onPress={finish} />
        <Button
          title="إلغاء"
          variant="ghost"
          onPress={() =>
            Alert.alert('إلغاء التمرين؟', 'لن يتم حفظ التقدم.', [
              { text: 'متابعة التمرين', style: 'cancel' },
              { text: 'إلغاء', style: 'destructive', onPress: onExit },
            ])
          }
        />
      </ScrollView>
      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </View>
  );
}
