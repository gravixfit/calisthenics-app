import React from 'react';
import {
  Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextProps, TextStyle, View, ViewStyle,
} from 'react-native';
import { colors, radius } from '../theme';

export function T({ style, muted, size, bold, center, ...rest }: TextProps & {
  muted?: boolean; size?: number; bold?: boolean; center?: boolean;
}) {
  return (
    <Text
      {...rest}
      style={[
        styles.text,
        muted && { color: colors.muted },
        size ? { fontSize: size } : null,
        bold && { fontWeight: '700' },
        center && { textAlign: 'center' },
        style,
      ]}
    />
  );
}

export function Row({ style, children, gap = 8 }: { style?: StyleProp<ViewStyle>; children: React.ReactNode; gap?: number }) {
  return <View style={[{ flexDirection: 'row-reverse', alignItems: 'center', gap }, style]}>{children}</View>;
}

export function Card({ style, children, onPress }: { style?: StyleProp<ViewStyle>; children: React.ReactNode; onPress?: () => void }) {
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({ title, onPress, variant = 'primary', style, disabled }: {
  title: string; onPress: () => void; variant?: 'primary' | 'ghost' | 'danger'; style?: StyleProp<ViewStyle>; disabled?: boolean;
}) {
  const bg = variant === 'primary' ? colors.primary : variant === 'danger' ? colors.danger : colors.cardAlt;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.btn, { backgroundColor: bg, opacity: disabled ? 0.4 : pressed ? 0.8 : 1 }, style]}
    >
      <Text style={[styles.btnText, variant === 'primary' && { color: colors.onPrimary }]}>{title}</Text>
    </Pressable>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && { backgroundColor: colors.primary, borderColor: colors.primary }]}>
      <Text style={[styles.chipText, active && { color: colors.onPrimary, fontWeight: '700' }]}>{label}</Text>
    </Pressable>
  );
}

export function Progress({ value, max, color = colors.primary, height = 8 }: { value: number; max: number; color?: string; height?: number }) {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <View style={{ height, backgroundColor: colors.cardAlt, borderRadius: height, overflow: 'hidden', flexDirection: 'row-reverse' }}>
      <View style={{ width: `${pct * 100}%`, backgroundColor: value > max ? colors.danger : color, borderRadius: height }} />
    </View>
  );
}

export function Input(props: TextInputProps & { label?: string; style?: StyleProp<TextStyle> }) {
  const { label, style, ...rest } = props;
  return (
    <View style={{ gap: 6 }}>
      {label ? <T muted size={13}>{label}</T> : null}
      <TextInput placeholderTextColor={colors.muted} {...rest} style={[styles.input, style]} />
    </View>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <T bold size={18} style={{ marginTop: 8, marginBottom: 4 }}>{children}</T>;
}

export function Badge({ label, color = colors.cardAlt }: { label: string; color?: string }) {
  return (
    <View style={{ backgroundColor: color, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }}>
      <Text style={{ color: colors.text, fontSize: 12 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.text, fontSize: 15, textAlign: 'right', writingDirection: 'rtl' },
  card: { backgroundColor: colors.card, borderRadius: radius, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 8 },
  btn: { paddingVertical: 14, paddingHorizontal: 18, borderRadius: radius, alignItems: 'center' },
  btnText: { color: colors.text, fontSize: 16, fontWeight: '700' },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  chipText: { color: colors.text, fontSize: 14 },
  input: {
    backgroundColor: colors.cardAlt, color: colors.text, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 16, textAlign: 'right', writingDirection: 'rtl', borderWidth: 1, borderColor: colors.border,
  },
});
