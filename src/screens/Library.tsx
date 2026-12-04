import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import { Badge, Card, Chip, IconTile, Input, Row, ScreenTitle, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { CATEGORY_ICON } from '../components/catIcon';
import { ExerciseModal } from '../components/ExerciseModal';
import { CATEGORY_LABEL, Category, Exercise, EXERCISES, LEVEL_LABEL } from '../data/exercises';
import { colors } from '../theme';

export default function Library() {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [q, setQ] = useState('');
  const [ex, setEx] = useState<Exercise | null>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return EXERCISES.filter(
      (e) => (cat === 'all' || e.category === cat) && (!s || e.name.includes(s) || e.en.toLowerCase().includes(s)),
    );
  }, [cat, q]);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 20, gap: 12 }}>
        <ScreenTitle title="التمارين" subtitle={`${EXERCISES.length} تمرين بوزن الجسم`} />
        <Input icon="search" value={q} onChangeText={setQ} placeholder="ابحث عن تمرين..." />
        <Row gap={8} style={{ flexWrap: 'wrap' }}>
          <Chip label="الكل" active={cat === 'all'} onPress={() => setCat('all')} />
          {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
            <Chip key={c} label={CATEGORY_LABEL[c]} active={cat === c} onPress={() => setCat(c)} />
          ))}
        </Row>
      </View>
      <FlatList
        data={list}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingTop: 14, gap: 10, paddingBottom: 120 }}
        ListEmptyComponent={<T muted center>لا توجد نتائج</T>}
        renderItem={({ item }) => (
          <Card onPress={() => setEx(item)} style={{ padding: 14 }}>
            <Row gap={14}>
              <IconTile icon={CATEGORY_ICON[item.category]} size={46} tone={item.level === 'advanced' ? 'gold' : 'glass'} />
              <View style={{ flex: 1, gap: 2 }}>
                <T weight="bold" size={16}>{item.name}</T>
                <T muted size={12} numberOfLines={1}>{item.muscles}</T>
              </View>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <Badge label={LEVEL_LABEL[item.level]} tone={item.level === 'beginner' ? 'navy' : item.level === 'intermediate' ? 'glass' : 'gold'} />
              </View>
              <Icon name="next" size={18} color={colors.muted} />
            </Row>
          </Card>
        )}
      />
      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </View>
  );
}
