import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Button, Card, IconTile, Press, Row, ScreenTitle, SectionTitle, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { CATEGORY_ICON } from '../components/catIcon';
import { ExerciseModal } from '../components/ExerciseModal';
import { PROGRAMS } from '../data/programs';
import { Exercise, exerciseById, LEVEL_LABEL } from '../data/exercises';
import { useStore } from '../store';
import { colors, gold } from '../theme';

const LEVEL_ICON = { beginner: 'flame', intermediate: 'bolt', advanced: 'trophy' } as const;

export default function Workouts({ start }: { start: (programId: string, day: number) => void }) {
  const { state, update } = useStore();
  const [selected, setSelected] = useState(state.programId ?? PROGRAMS[0].id);
  const [ex, setEx] = useState<Exercise | null>(null);
  const program = PROGRAMS.find((p) => p.id === selected)!;
  const isActive = state.programId === program.id;
  const next = (state.nextDay[program.id] ?? 0) % program.days.length;

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="البرامج" subtitle="اختر مستواك وابدأ" />

      <Row gap={10} style={{ alignItems: 'stretch' }}>
        {PROGRAMS.map((p) => {
          const on = p.id === selected;
          return (
            <Press key={p.id} onPress={() => setSelected(p.id)} style={{ flex: 1 }}>
              <View style={{ borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: on ? 'transparent' : colors.border }}>
                <LinearGradient
                  colors={on ? gold : ['rgba(28,52,96,0.9)', 'rgba(12,26,52,0.9)']}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                  style={{ padding: 14, gap: 10, height: 124, justifyContent: 'space-between' }}
                >
                  <Icon name={LEVEL_ICON[p.level]} size={28} color={on ? colors.onPrimary : colors.accent} />
                  <View>
                    <T weight="black" size={20} style={{ color: on ? colors.onPrimary : colors.text, lineHeight: 28 }}>{LEVEL_LABEL[p.level]}</T>
                    <T size={12} style={{ color: on ? 'rgba(10,22,40,0.75)' : colors.muted }}>{p.daysPerWeek} أيام/أسبوع</T>
                  </View>
                </LinearGradient>
              </View>
            </Press>
          );
        })}
      </Row>

      <Card>
        <T weight="black" size={20}>{program.name}</T>
        <T muted size={14}>{program.description}</T>
        {isActive ? (
          <Row gap={6}><Icon name="check" size={18} color={colors.primary} /><T gold weight="bold">برنامجك الحالي</T></Row>
        ) : (
          <Button title="اعتمد هذا البرنامج" variant="ghost" onPress={() => update((s) => ({ ...s, programId: program.id }))} />
        )}
      </Card>

      {program.days.map((day, i) => (
        <View key={i} style={{ gap: 8 }}>
          <SectionTitle action={isActive && i === next ? <Badge label="التالي" tone="gold" /> : undefined}>{day.title}</SectionTitle>
          <Card highlight={isActive && i === next}>
            {day.items.map((it, k) => {
              const e = exerciseById(it.exerciseId);
              return (
                <Press key={it.exerciseId} onPress={() => setEx(e)}>
                  <Row gap={12} style={{ paddingVertical: 6, borderTopWidth: k ? 1 : 0, borderColor: colors.hairline }}>
                    <IconTile icon={CATEGORY_ICON[e.category]} size={34} tone="glass" />
                    <View style={{ flex: 1 }}>
                      <T weight="semibold">{e.name}</T>
                      <T muted size={12}>{it.sets} × {it.reps} · راحة {it.rest}ث</T>
                    </View>
                    <Icon name="info" size={18} color={colors.muted} />
                  </Row>
                </Press>
              );
            })}
            <Button title={`ابدأ ${day.title}`} icon="play" onPress={() => start(program.id, i)} style={{ marginTop: 6 }} />
          </Card>
        </View>
      ))}

      <Card>
        <Row gap={12}>
          <IconTile icon="trophy" size={40} />
          <View style={{ flex: 1 }}>
            <T weight="bold">قاعدة التطور</T>
            <T muted size={13}>إذا أكملت الحد الأعلى من التكرارات بأداء نظيف في كل المجموعات، انتقل للتمرين الأصعب.</T>
          </View>
        </Row>
      </Card>

      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </ScrollView>
  );
}
