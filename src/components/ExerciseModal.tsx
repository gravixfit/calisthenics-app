import React from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Button, IconTile, Row, T } from './ui';
import { CATEGORY_ICON } from './catIcon';
import { CATEGORY_LABEL, Exercise, LEVEL_LABEL } from '../data/exercises';
import { colors, gold } from '../theme';

export function ExerciseModal({ exercise, onClose }: { exercise: Exercise | null; onClose: () => void }) {
  return (
    <Modal visible={!!exercise} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(2,6,14,0.7)' }} onPress={onClose} />
      {exercise && (
        <View style={{ backgroundColor: colors.cardSolid, borderTopLeftRadius: 32, borderTopRightRadius: 32, maxHeight: '85%', borderTopWidth: 1, borderColor: 'rgba(212,175,55,0.35)' }}>
          <View style={{ alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.2)', marginTop: 10 }} />
          <ScrollView contentContainerStyle={{ padding: 24, gap: 14, paddingBottom: 48 }}>
            <Row gap={14}>
              <IconTile icon={CATEGORY_ICON[exercise.category]} size={56} />
              <View style={{ flex: 1 }}>
                <T weight="black" size={24} style={{ lineHeight: 34 }}>{exercise.name}</T>
                <T muted size={13}>{exercise.en}</T>
              </View>
            </Row>
            <Row>
              <Badge label={CATEGORY_LABEL[exercise.category]} tone="gold" />
              <Badge label={LEVEL_LABEL[exercise.level]} tone="navy" />
            </Row>
            <View style={{ backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 18, padding: 14, gap: 4 }}>
              <T muted size={12}>العضلات المستهدفة</T>
              <T weight="semibold">{exercise.muscles}</T>
            </View>
            <T weight="bold" size={17}>طريقة الأداء</T>
            {exercise.steps.map((s, i) => (
              <Row key={i} gap={12} style={{ alignItems: 'flex-start' }}>
                <LinearGradient colors={gold} style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}>
                  <T weight="black" size={13} center style={{ color: colors.onPrimary, lineHeight: 18 }}>{i + 1}</T>
                </LinearGradient>
                <T style={{ flex: 1 }}>{s}</T>
              </Row>
            ))}
            <View style={{ backgroundColor: 'rgba(212,175,55,0.1)', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: 'rgba(212,175,55,0.25)' }}>
              <T gold weight="bold" size={13}>نصيحة المدرب</T>
              <T>{exercise.tip}</T>
            </View>
            <Button title="إغلاق" variant="ghost" onPress={onClose} />
          </ScrollView>
        </View>
      )}
    </Modal>
  );
}
