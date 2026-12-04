import React from 'react';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

/** A 3D gold coin bearing the Gravix mark (pull-up bar over a G). Pure SVG, no assets. */
export function Medallion({ size = 140 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 1.08} viewBox="0 0 200 216">
      <Defs>
        <RadialGradient id="mFace" cx="35%" cy="28%" r="80%">
          <Stop offset="0" stopColor="#FFF1C1" />
          <Stop offset="0.35" stopColor="#E6C35A" />
          <Stop offset="0.75" stopColor="#B88E25" />
          <Stop offset="1" stopColor="#7A5C14" />
        </RadialGradient>
        <LinearGradient id="mEdge" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#6B4F10" />
          <Stop offset="0.3" stopColor="#B08A28" />
          <Stop offset="0.55" stopColor="#E9CB6E" />
          <Stop offset="0.8" stopColor="#9C7A1E" />
          <Stop offset="1" stopColor="#5C430C" />
        </LinearGradient>
        <LinearGradient id="mMark" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#1C3766" />
          <Stop offset="1" stopColor="#081428" />
        </LinearGradient>
        <RadialGradient id="mGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#D4AF37" stopOpacity="0.55" />
          <Stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="mShadow" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#000" stopOpacity="0.6" />
          <Stop offset="1" stopColor="#000" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      {/* ambient glow + floor shadow */}
      <Circle cx="100" cy="96" r="98" fill="url(#mGlow)" />
      <Ellipse cx="100" cy="202" rx="70" ry="10" fill="url(#mShadow)" />
      {/* coin thickness */}
      <Rect x="18" y="96" width="164" height="18" fill="url(#mEdge)" />
      <Ellipse cx="100" cy="114" rx="82" ry="76" fill="url(#mEdge)" />
      {/* face */}
      <Ellipse cx="100" cy="96" rx="82" ry="76" fill="url(#mFace)" />
      <Ellipse cx="100" cy="96" rx="70" ry="64" fill="none" stroke="#FFF3CF" strokeOpacity="0.55" strokeWidth="2" />
      <Ellipse cx="100" cy="97" rx="66" ry="60" fill="none" stroke="#6B4F10" strokeOpacity="0.5" strokeWidth="2" />
      {/* engraved mark: emboss = dark offset + navy fill + light rim */}
      <G transform="translate(100 98) scale(1 0.93)">
        <G transform="translate(1.5 2.5)" opacity="0.35">
          <Rect x="-46" y="-46" width="92" height="9" rx="4.5" fill="#3B2A05" />
          <Path d="M 22 -14 A 30 30 0 1 0 30 6 L 8 6" fill="none" stroke="#3B2A05" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </G>
        <Rect x="-46" y="-46" width="92" height="9" rx="4.5" fill="url(#mMark)" />
        <Rect x="-24" y="-50" width="7" height="17" rx="3" fill="#F5EEDC" />
        <Rect x="17" y="-50" width="7" height="17" rx="3" fill="#F5EEDC" />
        <Path d="M 22 -14 A 30 30 0 1 0 30 6 L 8 6" fill="none" stroke="url(#mMark)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </G>
      {/* specular sweep */}
      <Path d="M 40 60 Q 80 20 140 34" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none" />
    </Svg>
  );
}
