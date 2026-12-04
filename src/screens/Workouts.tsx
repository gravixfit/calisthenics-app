import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Badge, Button, Card, Chip, Row, SectionTitle, T } from '../components/ui';
import { ExerciseModal } from '../components/ExerciseModal';
import { PROGRAMS } from '../data/programs';
import { Exercise, exerciseById, LEVEL_LABEL } from '../data/exercises';
import { useStore } from '../store';
import { colors } from '../theme';

export default function Workouts({ start }: { start: (programId: string, day: number) => void }) {
  const { state, update } = useStore();
  const [selected, setSelected] = useState(state.programId ?? PROGRAMS[0].id);
  const [ex, setEx] = useState<Exercise | null>(null);
  const program = PROGRAMS.find((p) => p.id === selected)!;
  const isActive = state.programId === program.id;
  const next = (state.nextDay[program.id] ?? 0) % program.days.length;

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
      <T size={26} bold>البرامج</T>
      <Row style={{ flexWrap: 'wrap' }}>
        {PROGRAMS.map((p) => (
          <Chip key={p.id} label={LEVEL_LABEL[p.level]} active={p.id === selected} onPress={() => setSelected(p.id)} />
        ))}
      </Row>

      <Card>
        <T bold size={20}>{program.name}</T>
        <T muted>{program.description}</T>
        <Row>
          <Badge label={`${program.daysPerWeek} أيام / أسبوع`} />
          <Badge label={LEVEL_LABEL[program.level]} color={colors.primaryDark} />
        </Row>
        {isActive ? (
          <T style={{ color: colors.primary }}>✓ هذا برنامجك الحالي</T>
        ) : (
          <Button title="اعتمد هذا البرنامج" variant="ghost" onPress={() => update((s) => ({ ...s, programId: program.id }))} />
        )}
      </Card>

      {program.days.map((day, i) => (
        <View key={i} style={{ gap: 8 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <SectionTitle>{day.title}</SectionTitle>
            {isActive && i === next && <Badge label="التالي" color={colors.primaryDark} />}
          </Row>
          <Card>
            {day.items.map((it) => {
              const e = exerciseById(it.exerciseId);
              return (
                <Row key={it.exerciseId} style={{ justifyContent: 'space-between', paddingVertical: 6 }}>
                  <T onPress={() => setEx(e)} style={{ flex: 1, textDecorationLine: 'underline' }}>{e.name}</T>
                  <T muted>{it.sets} × {it.reps}</T>
                </Row>
              );
            })}
            <Button title={`ابدأ ${day.title}`} onPress={() => start(program.id, i)} style={{ marginTop: 6 }} />
          </Card>
        </View>
      ))}

      <Card>
        <T bold>قاعدة التطور</T>
        <T muted>
          عندما تكمل الحد الأعلى من التكرارات في كل المجموعات بأداء نظيف، انتقل للتمرين الأصعب في نفس الفئة أو للمستوى التالي.
        </T>
      </Card>

      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </ScrollView>
  );
}
