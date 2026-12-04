import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Badge, Card, Chip, Input, Row, T } from '../components/ui';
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
      <View style={{ padding: 20, paddingBottom: 8, gap: 12 }}>
        <T size={26} bold>مكتبة التمارين</T>
        <Input value={q} onChangeText={setQ} placeholder="ابحث عن تمرين..." />
        <Row style={{ flexWrap: 'wrap' }}>
          <Chip label="الكل" active={cat === 'all'} onPress={() => setCat('all')} />
          {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
            <Chip key={c} label={CATEGORY_LABEL[c]} active={cat === c} onPress={() => setCat(c)} />
          ))}
        </Row>
      </View>
      <FlatList
        data={list}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ padding: 20, paddingTop: 8, gap: 10, paddingBottom: 40 }}
        ListEmptyComponent={<T muted center>لا توجد نتائج</T>}
        renderItem={({ item }) => (
          <Card onPress={() => setEx(item)}>
            <Row style={{ justifyContent: 'space-between' }}>
              <T bold size={16} style={{ flex: 1 }}>{item.name}</T>
              <Badge
                label={LEVEL_LABEL[item.level]}
                color={item.level === 'beginner' ? colors.cardAlt : item.level === 'intermediate' ? colors.primaryDark : '#6B4E16'}
              />
            </Row>
            <T muted size={13}>{CATEGORY_LABEL[item.category]} · {item.muscles}</T>
          </Card>
        )}
      />
      <ExerciseModal exercise={ex} onClose={() => setEx(null)} />
    </View>
  );
}
