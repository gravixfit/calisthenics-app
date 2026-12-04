import React, { useRef } from 'react';
import {
  Animated, Pressable, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextProps, TextStyle, View, ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Svg, { Circle, Defs, LinearGradient as SvgLinear, RadialGradient, Rect, Stop } from 'react-native-svg';
import { colors, font, glow, gold, radius, shadow } from '../theme';
import { Icon, IconName } from './Icon';

export const tap = () => {
  Haptics.selectionAsync().catch(() => {});
};

type Weight = 'regular' | 'medium' | 'semibold' | 'bold' | 'black';

export function T({ style, muted, size, bold, weight, center, gold: isGold, ...rest }: TextProps & {
  muted?: boolean; size?: number; bold?: boolean; weight?: Weight; center?: boolean; gold?: boolean;
}) {
  const w: Weight = weight ?? (bold ? 'bold' : 'regular');
  return (
    <Text
      {...rest}
      style={[
        styles.text,
        { fontFamily: font[w] },
        muted && { color: colors.muted },
        isGold && { color: colors.primary },
        size ? { fontSize: size, lineHeight: Math.round(size * 1.5) } : null,
        center && { textAlign: 'center' },
        style,
      ]}
    />
  );
}

export function Row({ style, children, gap = 8 }: { style?: StyleProp<ViewStyle>; children: React.ReactNode; gap?: number }) {
  return <View style={[{ flexDirection: 'row-reverse', alignItems: 'center', gap }, style]}>{children}</View>;
}

/** Animated press feedback: slight scale down + haptic. */
export function Press({ onPress, style, children, disabled, haptic = true }: {
  onPress?: () => void; style?: StyleProp<ViewStyle>; children: React.ReactNode; disabled?: boolean; haptic?: boolean;
}) {
  const s = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(s, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  // Layout props must sit on the outer Pressable so the item sizes correctly inside rows/columns.
  const flat = StyleSheet.flatten(style) || {};
  return (
    <Pressable
      style={{ flex: flat.flex, alignSelf: flat.alignSelf }}
      disabled={disabled}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      onPress={() => {
        if (haptic) tap();
        onPress?.();
      }}
    >
      <Animated.View style={[style, { transform: [{ scale: s }] }, disabled && { opacity: 0.4 }]}>{children}</Animated.View>
    </Pressable>
  );
}

/** Glass card: translucent navy, gold hairline, soft top highlight. */
export function Card({ style, children, onPress, highlight }: {
  style?: StyleProp<ViewStyle>; children: React.ReactNode; onPress?: () => void; highlight?: boolean;
}) {
  const inner = (
    <View style={[styles.card, highlight && { borderColor: 'rgba(212,175,55,0.45)' }, style]}>
      <LinearGradient
        colors={['rgba(255,255,255,0.07)', 'rgba(255,255,255,0)']}
        style={[StyleSheet.absoluteFill, { borderRadius: radius }]}
        pointerEvents="none"
      />
      {children}
    </View>
  );
  return onPress ? <Press onPress={onPress}>{inner}</Press> : inner;
}

/** Hero card with a deep navy-to-gold gradient. */
export function HeroCard({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ borderRadius: radius + 4, overflow: 'hidden' }, shadow, style]}>
      <LinearGradient colors={['#1D3A6B', '#0E2142', '#0A1628']} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }} style={{ padding: 20, gap: 10 }}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
          <Defs>
            <RadialGradient id="g" cx="15%" cy="0%" r="80%">
              <Stop offset="0" stopColor="#D4AF37" stopOpacity="0.35" />
              <Stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#g)" />
        </Svg>
        <View style={[StyleSheet.absoluteFill, { borderRadius: radius + 4, borderWidth: 1, borderColor: 'rgba(212,175,55,0.35)' }]} pointerEvents="none" />
        {children}
      </LinearGradient>
    </View>
  );
}

export function Button({ title, onPress, variant = 'primary', style, disabled, icon }: {
  title: string; onPress: () => void; variant?: 'primary' | 'ghost' | 'danger'; style?: StyleProp<ViewStyle>; disabled?: boolean; icon?: IconName;
}) {
  if (variant === 'primary') {
    return (
      <Press onPress={onPress} disabled={disabled} style={[{ borderRadius: 18 }, glow, style]}>
        <LinearGradient colors={gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.btn}>
          <LinearGradient colors={['rgba(255,255,255,0.45)', 'rgba(255,255,255,0)']} style={styles.btnShine} pointerEvents="none" />
          <Row gap={8} style={{ justifyContent: 'center' }}>
            {icon && <Icon name={icon} size={18} color={colors.onPrimary} stroke={2.4} />}
            <Text style={[styles.btnText, { color: colors.onPrimary }]}>{title}</Text>
          </Row>
        </LinearGradient>
      </Press>
    );
  }
  return (
    <Press
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, styles.ghost, variant === 'danger' && { borderColor: 'rgba(255,90,95,0.5)', backgroundColor: 'rgba(255,90,95,0.12)' }, style]}
    >
      <Row gap={8} style={{ justifyContent: 'center' }}>
        {icon && <Icon name={icon} size={18} color={variant === 'danger' ? colors.danger : colors.text} />}
        <Text style={[styles.btnText, variant === 'danger' && { color: colors.danger }]}>{title}</Text>
      </Row>
    </Press>
  );
}

export function IconButton({ icon, onPress, size = 44 }: { icon: IconName; onPress: () => void; size?: number }) {
  return (
    <Press onPress={onPress} style={[styles.iconBtn, { width: size, height: size, borderRadius: size / 2 }]}>
      <Icon name={icon} size={size * 0.45} />
    </Press>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Press onPress={onPress} style={[styles.chip, active && { borderColor: 'transparent', ...glow, shadowOpacity: 0.25 }]}>
      {active && <LinearGradient colors={gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[StyleSheet.absoluteFill, { borderRadius: 20 }]} />}
      <Text style={[styles.chipText, active && { color: colors.onPrimary, fontFamily: font.bold }]}>{label}</Text>
    </Press>
  );
}

export function Progress({ value, max, color = colors.primary, height = 8 }: { value: number; max: number; color?: string; height?: number }) {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const over = value > max;
  return (
    <View style={{ height, backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: height, overflow: 'hidden', flexDirection: 'row-reverse' }}>
      <LinearGradient
        colors={over ? ['#FF8A8E', colors.danger] : [lighten(color), color]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={{ width: `${pct * 100}%`, borderRadius: height }}
      />
    </View>
  );
}

const lighten = (hex: string) => {
  if (!hex.startsWith('#') || hex.length !== 7) return hex;
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.45);
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
};

/**
 * 3D-looking progress ring: recessed track, gradient arc, specular highlight and a glowing end cap.
 */
export function Ring({ size, stroke, value, max, colorsFrom, children }: {
  size: number; stroke: number; value: number; max: number; colorsFrom: readonly [string, string]; children?: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const id = `r${size}${stroke}${colorsFrom[0].replace(/[^a-z0-9]/gi, '')}`;
  const angle = pct * 2 * Math.PI - Math.PI / 2;
  const cx = size / 2 + r * Math.cos(angle);
  const cy = size / 2 + r * Math.sin(angle);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <SvgLinear id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colorsFrom[0]} />
            <Stop offset="1" stopColor={colorsFrom[1]} />
          </SvgLinear>
        </Defs>
        {/* recessed track */}
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(0,0,0,0.45)" strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r + stroke / 2 - 1} stroke="rgba(255,255,255,0.05)" strokeWidth={1} fill="none" />
        {pct > 0 && (
          <>
            {/* arc */}
            <Circle
              cx={size / 2} cy={size / 2} r={r} stroke={`url(#${id})`} strokeWidth={stroke} fill="none"
              strokeDasharray={`${c * pct} ${c}`} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
            {/* specular highlight for depth */}
            <Circle
              cx={size / 2} cy={size / 2} r={r - stroke * 0.22} stroke="rgba(255,255,255,0.35)" strokeWidth={Math.max(1, stroke * 0.14)} fill="none"
              strokeDasharray={`${(2 * Math.PI * (r - stroke * 0.22)) * pct * 0.92} ${c}`} strokeLinecap="round"
              transform={`rotate(-88 ${size / 2} ${size / 2})`}
            />
            {/* glowing end cap */}
            <Circle cx={cx} cy={cy} r={stroke * 0.62} fill={colorsFrom[0]} opacity={0.25} />
            <Circle cx={cx} cy={cy} r={stroke * 0.42} fill={colorsFrom[0]} />
          </>
        )}
      </Svg>
      {children}
    </View>
  );
}

export function Input(props: TextInputProps & { label?: string; style?: StyleProp<TextStyle>; icon?: IconName }) {
  const { label, style, icon, ...rest } = props;
  return (
    <View style={{ gap: 6 }}>
      {label ? <T muted size={13} weight="medium">{label}</T> : null}
      <View style={styles.inputWrap}>
        {icon && <Icon name={icon} size={18} color={colors.muted} />}
        <TextInput placeholderTextColor="#5E6B85" {...rest} style={[styles.input, style]} />
      </View>
    </View>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Row style={{ justifyContent: 'space-between', marginTop: 10 }}>
      <T weight="bold" size={19}>{children}</T>
      {action}
    </Row>
  );
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={{ marginTop: 6, marginBottom: 4 }}>
      {subtitle ? <T muted size={14}>{subtitle}</T> : null}
      <T weight="black" size={32} style={{ lineHeight: 44 }}>{title}</T>
    </View>
  );
}

export function Badge({ label, tone = 'glass' }: { label: string; tone?: 'glass' | 'gold' | 'navy' }) {
  const bg = tone === 'gold' ? 'rgba(212,175,55,0.18)' : tone === 'navy' ? 'rgba(125,180,255,0.14)' : 'rgba(255,255,255,0.07)';
  const fg = tone === 'gold' ? colors.accent : tone === 'navy' ? colors.protein : colors.text;
  return (
    <View style={{ backgroundColor: bg, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 }}>
      <Text style={{ color: fg, fontSize: 12, fontFamily: font.semibold }}>{label}</Text>
    </View>
  );
}

/** Gold gradient tile holding an icon — used as a 3D-ish emblem. */
export function IconTile({ icon, size = 44, tone = 'gold' }: { icon: IconName; size?: number; tone?: 'gold' | 'glass' }) {
  if (tone === 'glass') {
    return (
      <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: 'rgba(212,175,55,0.12)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(212,175,55,0.25)' }}>
        <Icon name={icon} size={size * 0.5} color={colors.accent} />
      </View>
    );
  }
  return (
    <View style={[{ borderRadius: size * 0.32 }, glow, { shadowOpacity: 0.3 }]}>
      <LinearGradient colors={gold} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: size, height: size, borderRadius: size * 0.32, alignItems: 'center', justifyContent: 'center' }}>
        <LinearGradient colors={['rgba(255,255,255,0.5)', 'rgba(255,255,255,0)']} style={{ position: 'absolute', top: 1, left: 3, right: 3, height: size * 0.45, borderRadius: size * 0.3 }} />
        <Icon name={icon} size={size * 0.5} color={colors.onPrimary} stroke={2.3} />
      </LinearGradient>
    </View>
  );
}

/** App-wide backdrop: deep navy with soft gold and blue glows. */
export function Backdrop() {
  return (
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="b1" cx="100%" cy="0%" r="70%">
          <Stop offset="0" stopColor="#D4AF37" stopOpacity="0.16" />
          <Stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="b2" cx="0%" cy="55%" r="65%">
          <Stop offset="0" stopColor="#2A5BAA" stopOpacity="0.22" />
          <Stop offset="1" stopColor="#2A5BAA" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={colors.bg} />
      <Rect width="100%" height="100%" fill="url(#b2)" />
      <Rect width="100%" height="100%" fill="url(#b1)" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.text, fontSize: 15, textAlign: 'right', writingDirection: 'rtl' },
  card: {
    backgroundColor: colors.card, borderRadius: radius, padding: 18, borderWidth: 1, borderColor: colors.border, gap: 10,
    overflow: 'hidden',
  },
  btn: { paddingVertical: 15, paddingHorizontal: 20, borderRadius: 18, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  btnShine: { position: 'absolute', top: 0, left: 0, right: 0, height: '55%' },
  ghost: { backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: colors.hairline },
  btnText: { color: colors.text, fontSize: 16, fontFamily: font.bold },
  iconBtn: { backgroundColor: 'rgba(255,255,255,0.07)', borderWidth: 1, borderColor: colors.hairline, alignItems: 'center', justifyContent: 'center' },
  chip: {
    paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: colors.hairline,
    backgroundColor: 'rgba(255,255,255,0.05)', overflow: 'hidden',
  },
  chipText: { color: colors.text, fontSize: 14, fontFamily: font.medium },
  inputWrap: {
    flexDirection: 'row-reverse', alignItems: 'center', gap: 10, backgroundColor: 'rgba(0,0,0,0.28)', borderRadius: 16,
    paddingHorizontal: 14, borderWidth: 1, borderColor: colors.hairline, overflow: 'hidden',
  },
  input: { flex: 1, minWidth: 0, width: '100%', color: colors.text, paddingVertical: 13, fontSize: 16, textAlign: 'right', writingDirection: 'rtl', fontFamily: font.medium },
});
