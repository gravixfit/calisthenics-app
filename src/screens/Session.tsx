import React, { useEffect, useRef, useState } from 'react';
import { Alert, Platform, ScrollView, Vibration, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Button, Card, IconButton, IconTile, Press, Progress, Ring, Row, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { CATEGORY_ICON } from '../components/catIcon';
import { ExerciseModal } from '../components/ExerciseModal';
import { programById } from '../data/programs';
import { Exercise, exerciseById } from '../data/exercises';
import { todayKey, useStore } from '../store';
import { colors, gold } from '../theme';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// RN-web has no Alert buttons; fall back to window.confirm there.
function confirm(title: string, msg: string, ok: string, onOk: () => void) {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(`${title}\n${msg}`)) onOk();
    return;
  }
  Alert.alert(title, msg, [{ text: 'إلغاء', style: 'cancel' }, { text: ok, style: 'destructive', onPress: onOk }]);
}

export default function Session({ programId, dayIndex, onExit }: { programId: string; dayIndex: number; onExit: () => void }) {
  const { update } = useStore();
  const program = programById(programId);
  const day = program.days[dayIndex];
  const [done, setDone] = useState<boolean[][]>(() => day.items.map((it) => Array(it.sets).fill(false)));
  const [startedAt] = useState(() => Date.now());
  const [now, setNow] = useState(Date.now());
  const [rest, setRest] = useState<{ end: number; total: number } | null>(null);
  const [ex, setEx] = useState<Exercise | null>(null);
  const [finished, setFinished] = useState<{ sets: number; sec: number } | null>(null);
  const buzzed = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const restLeft = rest ? Math.max(0, Math.ceil((rest.end - now) / 1000)) : 0;
  useEffect(() => {
    if (rest && restLeft === 0 && !buzzed.current) {
      buzzed.current = true;
      Vibration.vibrate(500);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setRest(null);
    }
  }, [restLeft, rest]);

  const toggle = (i: number, j: number) => {
    const nowDone = !done[i][j];
    setDone((d) => d.map((r, a) => (a === i ? r.map((v, b) => (b === j ? nowDone : v)) : r)));
    if (nowDone) {
      buzzed.current = false;
      const total = day.items[i].rest;
      setRest({ end: Date.now() + total * 1000, total });
    }
  };

  const total = done.flat().length;
  const completed = done.flat().filter(Boolean).length;
  const elapsed = Math.floor((now - startedAt) / 1000);

  const finish = () => {
    if (completed === 0) {
      confirm('لم تكمل أي مجموعة', 'هل تريد الخروج بدون حفظ؟', 'خروج', onExit);
      return;
    }
    update((s) => ({
      ...s,
      workouts: [...s.workouts, { date: todayKey(), programId, dayIndex, durationSec: elapsed, setsDone: completed }],
      nextDay: { ...s.nextDay, [programId]: (dayIndex + 1) % program.days.length },
    }));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setFinished({ sets: completed, sec: elapsed });
  };

  if (finished) {
    return (
      <View style={{ flex: 1, padding: 24, justifyContent: 'center', gap: 20, alignItems: 'center' }}>
        <Ring size={220} stroke={22} value={finished.sets} max={total} colorsFrom={[gold[0], gold[2]]}>
          <Icon name="trophy" size={64} color={colors.accent} stroke={1.8} />
        </Ring>
        <T weight="black" size={34} center>أحسنت يا بطل!</T>
        <T muted center size={16}>أكملت {finished.sets} من {total} مجموعة في {fmt(finished.sec)}</T>
        <Button title="رجوع للرئيسية" onPress={onExit} style={{ alignSelf: 'stretch' }} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 12, gap: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <View>
            <T muted size={13}>{program.name}</T>
            <T weight="black" size={26} style={{ lineHeight: 36 }}>{day.title}</T>
          </View>
          <Row gap={10}>
            <View style={{ alignItems: 'center' }}>
              <T weight="bold" size={20} style={{ fontVariant: ['tabular-nums'] }}>{fmt(elapsed)}</T>
              <T muted size={11}>المدة</T>
            </View>
            <IconButton icon="close" onPress={() => confirm('إلغاء التمرين؟', 'لن يتم حفظ التقدم.', 'إلغاء التمرين', onExit)} />
          </Row>
        </Row>
        <Row style={{ justifyContent: 'space-between' }}>
          <T muted size={12}>التقدم</T>
          <T gold weight="bold" size={12}>{completed}/{total} مجموعة</T>
        </Row>
        <Progress value={completed} max={total} height={6} />
      </View>

      {rest && (
        <View style={{ marginHorizontal: 20, marginTop: 14 }}>
          <Card highlight style={{ alignItems: 'center', paddingVertical: 20 }}>
            <Ring size={170} stroke={16} value={restLeft} max={rest.total} colorsFrom={[gold[0], gold[2]]}>
              <T weight="black" size={42} center style={{ lineHeight: 52, fontVariant: ['tabular-nums'] }}>{fmt(restLeft)}</T>
              <T muted size={12} center>راحة</T>
            </Ring>
            <Row gap={10}>
              <Button title="+15 ث" variant="ghost" onPress={() => setRest((r) => (r ? { end: r.end + 15000, total: r.total + 15 } : r))} />
              <Button title="تخطي الراحة" onPress={() => setRest(null)} />
            </Row>
          </Card>
        </View>
      )}

      <ScrollView contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
        {day.items.map((it, i) => {
          const e = exerciseById(it.exerciseId);
          const allDone = done[i].every(Boolean);
          return (
            <Card key={i} highlight={allDone}>
              <Row gap={12}>
                <IconTile icon={allDone ? 'check' : CATEGORY_ICON[e.category]} size={44} tone={allDone ? 'gold' : 'glass'} />
                <View style={{ flex: 1 }}>
                  <T weight="bold" size={17}>{e.name}</T>
                  <T muted size={12}>{it.sets} مجموعات × {it.reps} · راحة {it.rest}ث</T>
                </View>
                <Press onPress={() => setEx(e)}><Icon name="info" size={22} color={colors.accent} /></Press>
              </Row>
              <Row gap={10} style={{ flexWrap: 'wrap', marginTop: 2 }}>
                {done[i].map((d, j) => (
                  <Press key={j} onPress={() => toggle(i, j)}>
                    {d ? (
                      <LinearGradient colors={gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={setStyle}>
                        <Icon name="check" size={22} color={colors.onPrimary} stroke={3} />
                      </LinearGradient>
                    ) : (
                      <View style={[setStyle, { backgroundColor: 'rgba(0,0,0,0.3)', borderWidth: 1, borderColor: colors.hairline }]}>
                        <T weight="bold" center>{j + 1}</T>
                      </View>
                    )}
                  </Press>
                ))}
              </Row>
            </Card>
          );
        })}
        <Button title="إنهاء وحفظ التمرين" icon="check" onPress={finish} />
      </ScrollView>
      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </View>
  );
}

const setStyle = { width: 54, height: 54, borderRadius: 18, alignItems: 'center' as const, justifyContent: 'center' as const };
