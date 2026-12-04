import React, { useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native';
import { Button, Card, Chip, IconButton, IconTile, Input, Press, Ring, Row, ScreenTitle, SectionTitle, T } from '../components/ui';
import { Icon } from '../components/Icon';
import { Food, FOOD_GROUP_LABEL, foodById, FOODS } from '../data/foods';
import { computeTargets } from '../nutrition';
import { todayKey, useStore } from '../store';
import { colors, gold } from '../theme';

const shift = (key: string, days: number) => {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayKey(dt);
};

export default function Nutrition() {
  const { state, update } = useStore();
  const [date, setDate] = useState(todayKey());
  const [adding, setAdding] = useState(false);
  const t = computeTargets(state.profile!);
  const entries = state.food[date] ?? [];
  const water = state.water[date] ?? 0;
  const isToday = date === todayKey();
  const cups = Math.round(t.water / 250);
  const cupsDone = Math.round(water / 250);

  const totals = entries.reduce(
    (acc, e) => {
      const f = foodById(e.foodId);
      if (!f) return acc;
      const k = e.grams / 100;
      return { kcal: acc.kcal + f.kcal * k, p: acc.p + f.p * k, c: acc.c + f.c * k, f: acc.f + f.f * k };
    },
    { kcal: 0, p: 0, c: 0, f: 0 },
  );
  const remaining = t.calories - Math.round(totals.kcal);

  const setWater = (n: number) => update((s) => ({ ...s, water: { ...s.water, [date]: Math.max(0, n * 250) } }));
  const remove = (id: string) =>
    update((s) => ({ ...s, food: { ...s.food, [date]: (s.food[date] ?? []).filter((e) => e.id !== id) } }));

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
      <ScreenTitle title="التغذية" subtitle="وقود جسمك اليوم" />

      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="back" onPress={() => setDate(shift(date, -1))} size={40} />
        <T weight="bold" size={16}>{isToday ? 'اليوم' : date}</T>
        <View style={{ opacity: isToday ? 0.25 : 1 }}>
          <IconButton icon="next" onPress={() => !isToday && setDate(shift(date, 1))} size={40} />
        </View>
      </Row>

      <Card style={{ alignItems: 'center', paddingVertical: 22 }}>
        <Ring size={210} stroke={20} value={totals.kcal} max={t.calories} colorsFrom={[gold[0], gold[2]]}>
          <T weight="black" size={40} center style={{ lineHeight: 50 }}>{Math.abs(remaining)}</T>
          <T muted size={13} center>{remaining >= 0 ? 'سعرة متبقية' : 'سعرة زيادة'}</T>
        </Ring>
        <Row gap={6}>
          <T muted size={13}>أكلت</T>
          <T weight="bold" size={13}>{Math.round(totals.kcal)}</T>
          <T muted size={13}>من {t.calories} سعرة</T>
        </Row>
        <Row gap={10} style={{ alignSelf: 'stretch', justifyContent: 'space-around', marginTop: 6 }}>
          <Macro label="بروتين" value={totals.p} max={t.protein} c={['#B9D7FF', '#3E7BDB']} />
          <Macro label="كربوهيدرات" value={totals.c} max={t.carbs} c={['#FBE7A6', '#C9962A']} />
          <Macro label="دهون" value={totals.f} max={t.fat} c={['#FFFFFF', '#BDB39A']} />
        </Row>
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row gap={10}>
            <IconTile icon="drop" size={36} tone="glass" />
            <T weight="bold" size={16}>الماء</T>
          </Row>
          <T muted size={13}>{(water / 1000).toFixed(2)} / {(t.water / 1000).toFixed(1)} لتر</T>
        </Row>
        <Row gap={8} style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          {Array.from({ length: cups }).map((_, i) => {
            const full = i < cupsDone;
            return (
              <Press key={i} onPress={() => setWater(full && i === cupsDone - 1 ? i : i + 1)}>
                <View style={{
                  width: 34, height: 44, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center',
                  borderColor: full ? colors.water : 'rgba(79,195,247,0.25)', backgroundColor: full ? 'rgba(79,195,247,0.22)' : 'transparent',
                }}>
                  <Icon name="drop" size={16} color={full ? colors.water : 'rgba(79,195,247,0.35)'} />
                </View>
              </Press>
            );
          })}
        </Row>
        <T muted size={12} center>كل كوب = 250 مل · اضغط على الكوب لتعبئته</T>
      </Card>

      <SectionTitle action={<Press onPress={() => setAdding(true)}><Row gap={4}><Icon name="plus" size={18} color={colors.primary} /><T gold weight="bold">إضافة</T></Row></Press>}>
        الوجبات
      </SectionTitle>
      {entries.length === 0 ? (
        <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
          <IconTile icon="food" size={52} />
          <T weight="bold" center>ما سجلت أكل لهذا اليوم</T>
          <Button title="إضافة أكل" icon="plus" onPress={() => setAdding(true)} style={{ alignSelf: 'stretch' }} />
        </Card>
      ) : (
        <Card style={{ gap: 0, paddingVertical: 8 }}>
          {entries.map((e, idx) => {
            const f = foodById(e.foodId);
            if (!f) return null;
            return (
              <Row key={e.id} gap={12} style={{ paddingVertical: 10, borderTopWidth: idx ? 1 : 0, borderColor: colors.hairline }}>
                <View style={{ flex: 1 }}>
                  <T weight="semibold">{f.name}</T>
                  <T muted size={12}>{e.grams} غ · بروتين {Math.round((f.p * e.grams) / 100)} غ</T>
                </View>
                <T weight="black" size={17} gold>{Math.round((f.kcal * e.grams) / 100)}</T>
                <Press onPress={() => remove(e.id)}><Icon name="close" size={18} color={colors.muted} /></Press>
              </Row>
            );
          })}
        </Card>
      )}

      <AddFood
        visible={adding}
        onClose={() => setAdding(false)}
        onAdd={(foodId, grams) =>
          update((s) => ({
            ...s,
            food: { ...s.food, [date]: [...(s.food[date] ?? []), { id: `${Date.now()}-${Math.random()}`, foodId, grams }] },
          }))
        }
      />
    </ScrollView>
  );
}

function Macro({ label, value, max, c }: { label: string; value: number; max: number; c: readonly [string, string] }) {
  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      <Ring size={74} stroke={9} value={value} max={max} colorsFrom={c}>
        <T weight="bold" size={14} center>{Math.round(value)}</T>
      </Ring>
      <T size={12} weight="semibold" center>{label}</T>
      <T muted size={11} center>من {max} غ</T>
    </View>
  );
}

function AddFood({ visible, onClose, onAdd }: { visible: boolean; onClose: () => void; onAdd: (id: string, grams: number) => void }) {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<Food['group'] | 'all'>('all');
  const [picked, setPicked] = useState<Food | null>(null);
  const [servings, setServings] = useState(1);
  const [grams, setGrams] = useState('');

  const list = useMemo(
    () => FOODS.filter((f) => (group === 'all' || f.group === group) && (!q.trim() || f.name.includes(q.trim()))),
    [q, group],
  );

  const close = () => {
    setPicked(null);
    setQ('');
    setGrams('');
    setServings(1);
    onClose();
  };

  const g = picked ? (grams ? Number(grams) || 0 : Math.round(picked.serving * servings)) : 0;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={{ padding: 20, gap: 12 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T weight="black" size={24} style={{ flex: 1, lineHeight: 34 }}>{picked ? picked.name : 'إضافة أكل'}</T>
            <IconButton icon={picked ? 'back' : 'close'} onPress={picked ? () => setPicked(null) : close} size={40} />
          </Row>
          {!picked && (
            <>
              <Input icon="search" value={q} onChangeText={setQ} placeholder="ابحث: دجاج، رز، تمر..." />
              <Row gap={8} style={{ flexWrap: 'wrap' }}>
                <Chip label="الكل" active={group === 'all'} onPress={() => setGroup('all')} />
                {(Object.keys(FOOD_GROUP_LABEL) as Food['group'][]).map((k) => (
                  <Chip key={k} label={FOOD_GROUP_LABEL[k]} active={group === k} onPress={() => setGroup(k)} />
                ))}
              </Row>
            </>
          )}
        </View>

        {picked ? (
          <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }} keyboardShouldPersistTaps="handled">
            <Card style={{ alignItems: 'center' }}>
              <Ring size={150} stroke={14} value={1} max={1} colorsFrom={[gold[0], gold[2]]}>
                <T weight="black" size={34} center style={{ lineHeight: 42 }}>{Math.round((picked.kcal * g) / 100)}</T>
                <T muted size={12} center>سعرة</T>
              </Ring>
              <Row gap={18}>
                <Mini label="بروتين" v={(picked.p * g) / 100} />
                <Mini label="كربوهيدرات" v={(picked.c * g) / 100} />
                <Mini label="دهون" v={(picked.f * g) / 100} />
              </Row>
            </Card>
            <T muted size={13} center>عدد الحصص ({picked.servingLabel} ≈ {picked.serving} غ)</T>
            <Row gap={20} style={{ justifyContent: 'center' }}>
              <IconButton icon="minus" size={52} onPress={() => { setGrams(''); setServings((s) => Math.max(0.5, s - 0.5)); }} />
              <T weight="black" size={36} center style={{ minWidth: 70, lineHeight: 46 }}>{servings}</T>
              <IconButton icon="plus" size={52} onPress={() => { setGrams(''); setServings((s) => s + 0.5); }} />
            </Row>
            <Input label="أو أدخل الوزن بالغرام" value={grams} onChangeText={setGrams} keyboardType="number-pad" placeholder={String(Math.round(picked.serving * servings))} />
            <Button title="إضافة للوجبات" icon="plus" disabled={g <= 0} onPress={() => { onAdd(picked.id, g); close(); }} />
          </ScrollView>
        ) : (
          <FlatList
            data={list}
            keyExtractor={(f) => f.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, gap: 8 }}
            renderItem={({ item }) => (
              <Card onPress={() => setPicked(item)} style={{ padding: 14, gap: 2 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <T weight="semibold">{item.name}</T>
                    <T muted size={12}>{item.servingLabel} · {item.serving} غ</T>
                  </View>
                  <T gold weight="black" size={16}>{Math.round((item.kcal * item.serving) / 100)}</T>
                  <T muted size={11}>سعرة</T>
                </Row>
              </Card>
            )}
          />
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Mini({ label, v }: { label: string; v: number }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <T weight="bold" center>{Math.round(v)} غ</T>
      <T muted size={11} center>{label}</T>
    </View>
  );
}
