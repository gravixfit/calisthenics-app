import React, { useMemo, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { Button, Card, Chip, Input, Progress, Row, SectionTitle, T } from '../components/ui';
import { Food, FOOD_GROUP_LABEL, foodById, FOODS } from '../data/foods';
import { computeTargets } from '../nutrition';
import { todayKey, useStore } from '../store';
import { colors } from '../theme';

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

  const totals = entries.reduce(
    (acc, e) => {
      const f = foodById(e.foodId);
      if (!f) return acc;
      const k = e.grams / 100;
      return { kcal: acc.kcal + f.kcal * k, p: acc.p + f.p * k, c: acc.c + f.c * k, f: acc.f + f.f * k };
    },
    { kcal: 0, p: 0, c: 0, f: 0 },
  );

  const addWater = (ml: number) =>
    update((s) => ({ ...s, water: { ...s.water, [date]: Math.max(0, (s.water[date] ?? 0) + ml) } }));

  const remove = (id: string) =>
    update((s) => ({ ...s, food: { ...s.food, [date]: (s.food[date] ?? []).filter((e) => e.id !== id) } }));

  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
      <T size={26} bold>التغذية</T>

      <Row style={{ justifyContent: 'space-between' }}>
        <Pressable onPress={() => setDate(shift(date, -1))} hitSlop={10}><T size={22}>→</T></Pressable>
        <T bold>{isToday ? 'اليوم' : date}</T>
        <Pressable onPress={() => !isToday && setDate(shift(date, 1))} hitSlop={10}>
          <T size={22} style={{ opacity: isToday ? 0.2 : 1 }}>←</T>
        </Pressable>
      </Row>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold size={18}>السعرات</T>
          <T>
            <T bold size={18}>{Math.round(totals.kcal)}</T>
            <T muted> / {t.calories}</T>
          </T>
        </Row>
        <Progress value={totals.kcal} max={t.calories} height={10} />
        <T muted size={13}>
          المتبقي: {Math.max(0, t.calories - Math.round(totals.kcal))} سعرة
        </T>
        <Macro label="بروتين" value={totals.p} max={t.protein} color={colors.protein} />
        <Macro label="كربوهيدرات" value={totals.c} max={t.carbs} color={colors.carbs} />
        <Macro label="دهون" value={totals.f} max={t.fat} color={colors.fat} />
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <T bold>💧 الماء</T>
          <T muted>{(water / 1000).toFixed(2)} / {(t.water / 1000).toFixed(1)} لتر</T>
        </Row>
        <Progress value={water} max={t.water} color={colors.water} />
        <Row>
          <Button title="+ كوب (250 مل)" onPress={() => addWater(250)} style={{ flex: 1 }} variant="ghost" />
          <Button title="−" onPress={() => addWater(-250)} variant="ghost" />
        </Row>
      </Card>

      <Row style={{ justifyContent: 'space-between' }}>
        <SectionTitle>الوجبات</SectionTitle>
        <Pressable onPress={() => setAdding(true)}><T bold style={{ color: colors.primary }}>+ إضافة أكل</T></Pressable>
      </Row>
      {entries.length === 0 ? (
        <Card><T muted center>لم تسجل أي أكل بعد. اضغط "إضافة أكل".</T></Card>
      ) : (
        <Card style={{ gap: 0 }}>
          {entries.map((e, idx) => {
            const f = foodById(e.foodId);
            if (!f) return null;
            return (
              <Pressable
                key={e.id}
                onLongPress={() =>
                  Alert.alert('حذف', `حذف ${f.name}؟`, [
                    { text: 'إلغاء', style: 'cancel' },
                    { text: 'حذف', style: 'destructive', onPress: () => remove(e.id) },
                  ])
                }
                style={{ paddingVertical: 10, borderTopWidth: idx ? 1 : 0, borderColor: colors.border }}
              >
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={{ flex: 1 }}>
                    <T>{f.name}</T>
                    <T muted size={12}>{e.grams} غ · ب {Math.round((f.p * e.grams) / 100)}غ</T>
                  </View>
                  <T bold>{Math.round((f.kcal * e.grams) / 100)}</T>
                  <Pressable onPress={() => remove(e.id)} hitSlop={10}><T muted>✕</T></Pressable>
                </Row>
              </Pressable>
            );
          })}
        </Card>
      )}

      <Card>
        <T bold>نصائح لهدفك</T>
        <T muted>• وزّع البروتين على 3-5 وجبات (20-40 غ لكل وجبة).</T>
        <T muted>• كُل وجبة فيها بروتين ونشويات خلال ساعتين بعد التمرين.</T>
        <T muted>• نم 7-9 ساعات؛ النوم جزء أساسي من بناء العضل.</T>
      </Card>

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

function Macro({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <View style={{ gap: 4, marginTop: 4 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <T size={14}>{label}</T>
        <T muted size={13}>{Math.round(value)} / {max} غ</T>
      </Row>
      <Progress value={value} max={max} color={color} height={6} />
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
            <T size={22} bold>{picked ? picked.name : 'إضافة أكل'}</T>
            <Pressable onPress={picked ? () => setPicked(null) : close} hitSlop={10}>
              <T style={{ color: colors.primary }}>{picked ? 'رجوع' : 'إغلاق'}</T>
            </Pressable>
          </Row>
          {!picked && (
            <>
              <Input value={q} onChangeText={setQ} placeholder="ابحث: دجاج، رز، تمر..." />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, flexDirection: 'row-reverse' }}>
                <Chip label="الكل" active={group === 'all'} onPress={() => setGroup('all')} />
                {(Object.keys(FOOD_GROUP_LABEL) as Food['group'][]).map((k) => (
                  <Chip key={k} label={FOOD_GROUP_LABEL[k]} active={group === k} onPress={() => setGroup(k)} />
                ))}
              </ScrollView>
            </>
          )}
        </View>

        {picked ? (
          <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }} keyboardShouldPersistTaps="handled">
            <T muted>لكل 100 غ: {picked.kcal} سعرة · بروتين {picked.p}غ · كربوهيدرات {picked.c}غ · دهون {picked.f}غ</T>
            <T muted size={13}>عدد الحصص ({picked.servingLabel} ≈ {picked.serving} غ)</T>
            <Row gap={16} style={{ justifyContent: 'center' }}>
              <Button title="−" variant="ghost" onPress={() => { setGrams(''); setServings((s) => Math.max(0.5, s - 0.5)); }} />
              <T bold size={28}>{servings}</T>
              <Button title="+" variant="ghost" onPress={() => { setGrams(''); setServings((s) => s + 0.5); }} />
            </Row>
            <Input label="أو أدخل الوزن بالغرام" value={grams} onChangeText={setGrams} keyboardType="number-pad" placeholder={String(Math.round(picked.serving * servings))} />
            <Card>
              <Row style={{ justifyContent: 'space-between' }}>
                <T>السعرات</T><T bold>{Math.round((picked.kcal * g) / 100)}</T>
              </Row>
              <Row style={{ justifyContent: 'space-between' }}>
                <T>بروتين</T><T>{Math.round((picked.p * g) / 100)} غ</T>
              </Row>
            </Card>
            <Button
              title="إضافة"
              disabled={g <= 0}
              onPress={() => {
                onAdd(picked.id, g);
                close();
              }}
            />
          </ScrollView>
        ) : (
          <FlatList
            data={list}
            keyExtractor={(f) => f.id}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, gap: 8 }}
            renderItem={({ item }) => (
              <Card onPress={() => setPicked(item)} style={{ padding: 12, gap: 2 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T>{item.name}</T>
                  <T muted size={13}>{Math.round((item.kcal * item.serving) / 100)} سعرة / {item.servingLabel}</T>
                </Row>
              </Card>
            )}
          />
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}
