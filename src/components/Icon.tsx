import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '../theme';

export type IconName =
  | 'home' | 'bar' | 'book' | 'food' | 'user' | 'flame' | 'clock' | 'check' | 'plus' | 'minus'
  | 'back' | 'next' | 'drop' | 'play' | 'close' | 'search' | 'trophy' | 'calendar' | 'bolt' | 'scale' | 'info';

export function Icon({ name, size = 22, color = colors.text, stroke = 2 }: { name: IconName; size?: number; color?: string; stroke?: number }) {
  const p = { stroke: color, strokeWidth: stroke, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const body = (() => {
    switch (name) {
      case 'home': return <><Path d="M3 11l9-7 9 7" {...p} /><Path d="M5 10v10h14V10" {...p} /><Path d="M10 20v-6h4v6" {...p} /></>;
      case 'bar': return <><Path d="M2 6h20" {...p} /><Path d="M7 6v3a5 5 0 0010 0V6" {...p} /><Circle cx="12" cy="17" r="3" {...p} /></>;
      case 'book': return <><Path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" {...p} /><Path d="M4 19a2 2 0 012-2h13" {...p} /><Path d="M9 7h6" {...p} /></>;
      case 'food': return <><Path d="M12 21c-5 0-8-4-8-8 0-3 2-5 4.5-5 1.5 0 2.5.6 3.5 1.4 1-.8 2-1.4 3.5-1.4C18 8 20 10 20 13c0 4-3 8-8 8z" {...p} /><Path d="M12 9c0-3 1.5-5 4-6" {...p} /></>;
      case 'user': return <><Circle cx="12" cy="8" r="4" {...p} /><Path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" {...p} /></>;
      case 'flame': return <Path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 2-5 5-5 8 0 4 3 7 7 7z" {...p} />;
      case 'clock': return <><Circle cx="12" cy="13" r="8" {...p} /><Path d="M12 9v4l3 2M9 2h6" {...p} /></>;
      case 'check': return <Path d="M5 12.5l4.5 4.5L19 7.5" {...p} />;
      case 'plus': return <Path d="M12 5v14M5 12h14" {...p} />;
      case 'minus': return <Path d="M5 12h14" {...p} />;
      case 'back': return <Path d="M9 5l7 7-7 7" {...p} />;
      case 'next': return <Path d="M15 5l-7 7 7 7" {...p} />;
      case 'drop': return <Path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z" {...p} />;
      case 'play': return <Path d="M8 5v14l11-7z" fill={color} stroke={color} strokeWidth={stroke} strokeLinejoin="round" />;
      case 'close': return <Path d="M6 6l12 12M18 6L6 18" {...p} />;
      case 'search': return <><Circle cx="11" cy="11" r="7" {...p} /><Path d="M20 20l-4-4" {...p} /></>;
      case 'trophy': return <><Path d="M8 4h8v6a4 4 0 01-8 0V4z" {...p} /><Path d="M8 6H4a3 3 0 004 4M16 6h4a3 3 0 01-4 4M12 14v4M8 21h8" {...p} /></>;
      case 'calendar': return <><Rect x="3" y="5" width="18" height="16" rx="3" {...p} /><Path d="M3 10h18M8 3v4M16 3v4" {...p} /></>;
      case 'bolt': return <Path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" {...p} />;
      case 'scale': return <><Rect x="3" y="3" width="18" height="18" rx="5" {...p} /><Path d="M8 9a5 5 0 018 0l-3 3" {...p} /></>;
      case 'info': return <><Circle cx="12" cy="12" r="9" {...p} /><Path d="M12 11v5M12 8h.01" {...p} /></>;
    }
  })();
  return <Svg width={size} height={size} viewBox="0 0 24 24">{body}</Svg>;
}
