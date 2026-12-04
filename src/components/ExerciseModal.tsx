import React from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { Badge, Button, Row, T } from './ui';
import { CATEGORY_LABEL, Exercise, LEVEL_LABEL } from '../data/exercises';
import { colors } from '../theme';

export function ExerciseModal({ exercise, onClose }: { exercise: Exercise | null; onClose: () => void }) {
  return (
    <Modal visible={!!exercise} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: '#0008' }} onPress={onClose} />
      {exercise && (
        <View style={{ backgroundColor: colors.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '80%' }}>
          <ScrollView contentContainerStyle={{ padding: 24, gap: 14, paddingBottom: 40 }}>
            <T size={24} bold>{exercise.name}</T>
            <T muted>{exercise.en}</T>
            <Row>
              <Badge label={CATEGORY_LABEL[exercise.category]} color={colors.primaryDark} />
              <Badge label={LEVEL_LABEL[exercise.level]} />
            </Row>
            <T muted size={13}>العضلات المستهدفة</T>
            <T>{exercise.muscles}</T>
            <T muted size={13}>طريقة الأداء</T>
            {exercise.steps.map((s, i) => (
              <Row key={i} style={{ alignItems: 'flex-start' }}>
                <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
                  <T bold size={13} center>{i + 1}</T>
                </View>
                <T style={{ flex: 1 }}>{s}</T>
              </Row>
            ))}
            <View style={{ backgroundColor: colors.cardAlt, borderRadius: 12, padding: 12 }}>
              <T>💡 {exercise.tip}</T>
            </View>
            <Button title="إغلاق" variant="ghost" onPress={onClose} />
          </ScrollView>
        </View>
      )}
    </Modal>
  );
}
