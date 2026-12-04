export type Gender = 'm' | 'f';
export type Goal = 'lose' | 'maintain' | 'gain';
export type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very';

export const ACTIVITY: Record<Activity, { label: string; factor: number }> = {
  sedentary: { label: 'قليل الحركة', factor: 1.2 },
  light: { label: 'نشاط خفيف (1-3 أيام)', factor: 1.375 },
  moderate: { label: 'نشاط متوسط (3-5 أيام)', factor: 1.55 },
  active: { label: 'نشيط (6-7 أيام)', factor: 1.725 },
  very: { label: 'نشيط جداً', factor: 1.9 },
};

export const GOAL_LABEL: Record<Goal, string> = {
  lose: 'خسارة دهون',
  maintain: 'محافظة',
  gain: 'بناء عضل',
};

export interface Targets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number; // ml
}

/** Mifflin-St Jeor BMR -> TDEE -> goal adjustment -> macro split. */
export function computeTargets(p: {
  gender: Gender; age: number; height: number; weight: number; activity: Activity; goal: Goal;
}): Targets {
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.gender === 'm' ? 5 : -161);
  const tdee = bmr * ACTIVITY[p.activity].factor;
  const adj = p.goal === 'lose' ? -450 : p.goal === 'gain' ? 300 : 0;
  const minCal = p.gender === 'm' ? 1500 : 1200;
  const calories = Math.max(minCal, Math.round(tdee + adj));
  const protein = Math.round(p.weight * (p.goal === 'maintain' ? 1.6 : 2.0));
  const fat = Math.round((calories * 0.27) / 9);
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));
  const water = Math.round((p.weight * 35) / 250) * 250;
  return { calories, protein, carbs, fat, water };
}
