import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { Button, Chip, Input, Row, T } from './ui';
import { Profile } from '../store';
import { ACTIVITY, Activity, GOAL_LABEL, Goal } from '../nutrition';
import { LEVEL_LABEL, Level } from '../data/exercises';

export function ProfileForm({ initial, onSave, saveLabel }: { initial?: Profile | null; onSave: (p: Profile) => void; saveLabel: string }) {
  const [name, setName] = useState(initial?.name ?? '');
  const [gender, setGender] = useState<Profile['gender']>(initial?.gender ?? 'm');
  const [age, setAge] = useState(initial ? String(initial.age) : '');
  const [height, setHeight] = useState(initial ? String(initial.height) : '');
  const [weight, setWeight] = useState(initial ? String(initial.weight) : '');
  const [activity, setActivity] = useState<Activity>(initial?.activity ?? 'moderate');
  const [goal, setGoal] = useState<Goal>(initial?.goal ?? 'maintain');
  const [level, setLevel] = useState<Level>(initial?.level ?? 'beginner');

  const num = (s: string) => Number(s.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(',', '.'));

  const submit = () => {
    const a = num(age), h = num(height), w = num(weight);
    if (!(a >= 13 && a <= 90)) return Alert.alert('تنبيه', 'أدخل عمراً صحيحاً (13 - 90).');
    if (!(h >= 120 && h <= 230)) return Alert.alert('تنبيه', 'أدخل الطول بالسنتيمتر (120 - 230).');
    if (!(w >= 30 && w <= 250)) return Alert.alert('تنبيه', 'أدخل الوزن بالكيلوغرام (30 - 250).');
    onSave({ name: name.trim() || 'بطل', gender, age: a, height: h, weight: w, activity, goal, level });
  };

  return (
    <View style={{ gap: 16 }}>
      <Input label="الاسم" value={name} onChangeText={setName} placeholder="اسمك" />
      <View style={{ gap: 6 }}>
        <T muted size={13}>الجنس</T>
        <Row>
          <Chip label="ذكر" active={gender === 'm'} onPress={() => setGender('m')} />
          <Chip label="أنثى" active={gender === 'f'} onPress={() => setGender('f')} />
        </Row>
      </View>
      <Row gap={10}>
        <View style={{ flex: 1, minWidth: 0 }}><Input label="العمر" value={age} onChangeText={setAge} keyboardType="number-pad" placeholder="25" /></View>
        <View style={{ flex: 1, minWidth: 0 }}><Input label="الطول (سم)" value={height} onChangeText={setHeight} keyboardType="number-pad" placeholder="175" /></View>
        <View style={{ flex: 1, minWidth: 0 }}><Input label="الوزن (كغ)" value={weight} onChangeText={setWeight} keyboardType="decimal-pad" placeholder="75" /></View>
      </Row>
      <View style={{ gap: 6 }}>
        <T muted size={13}>مستوى النشاط اليومي</T>
        <Row style={{ flexWrap: 'wrap' }}>
          {(Object.keys(ACTIVITY) as Activity[]).map((k) => (
            <Chip key={k} label={ACTIVITY[k].label} active={activity === k} onPress={() => setActivity(k)} />
          ))}
        </Row>
      </View>
      <View style={{ gap: 6 }}>
        <T muted size={13}>هدفك</T>
        <Row style={{ flexWrap: 'wrap' }}>
          {(Object.keys(GOAL_LABEL) as Goal[]).map((k) => (
            <Chip key={k} label={GOAL_LABEL[k]} active={goal === k} onPress={() => setGoal(k)} />
          ))}
        </Row>
      </View>
      <View style={{ gap: 6 }}>
        <T muted size={13}>مستواك في الكاليسثنكس</T>
        <Row style={{ flexWrap: 'wrap' }}>
          {(Object.keys(LEVEL_LABEL) as Level[]).map((k) => (
            <Chip key={k} label={LEVEL_LABEL[k]} active={level === k} onPress={() => setLevel(k)} />
          ))}
        </Row>
        <T muted size={12}>
          مبتدئ: أقل من 5 ضغطات أو لا تستطيع العقلة. متوسط: 15+ ضغطة و3+ عقلات. متقدم: 10+ عقلات و20+ غطس.
        </T>
      </View>
      <Button title={saveLabel} onPress={submit} />
    </View>
  );
}
